# Project context: Login wall prototype

> **Local update — 2026-12-04:** Technical errors now use compact persistent toasts with text-only Retry for network, timeout, service and resend failures. Retry preserves entered details and shows loading. Success toasts close after five seconds. GitHub Pages publishes `main` at https://product-tpml.github.io/Loginwall2026-/.

> **Local update — 2026-12-03:** Applied `login-otp-improvements` through `d122184`, except the DH heading change. The wall and phone login heading remained "Log in for unlimited free access" as requested. It was changed on 2026-12-07 (see section 8). Other wording, behaviour and colour changes are retained.

> **Split on 2026-12-15:** the header-login popup was split out into the `Login flow` folder (cloned at `870a4ee` with full history). This folder is now the **login wall journey only**: there's no header **Log in** button, and login starts from the wall or the counter banner. Validation and popup/OTP behaviour were identical in both at the split.

> **Start here.** This file covers what the prototype does now, where things are in the code, what has changed and what's next.
>
> **Last checked against the code:** 2026-12-15, at the split commit (see section 8). The entry points, article sequence and validation were tested in headless Chrome: 28 flow checks, plus 28 validation scenarios on the wall field and the popup (opened from the banner) that matched the pre-split code exactly. Not tested on a real phone.
>
> **If documents disagree:** trust the code first, then this file, then `README.md` and `architechture.md`. Known mismatches are listed in [section 7](#7-outdated-docs-and-comments).

**Contents:** [1. Overview](#1-overview) · [2. Walkthrough](#2-walkthrough) · [3. Brands and versions](#3-brands-and-versions) · [4. Login and OTP rules](#4-login-and-otp-rules) · [5. Code map](#5-code-map) · [6. Plans and open items](#6-plans-and-open-items) · [7. Outdated docs](#7-outdated-docs-and-comments) · [8. Change log](#8-change-log) · [9. Keeping this file current](#9-keeping-this-file-current)

---

## 1. Overview

A clickable prototype of a login wall for four publications: **Deccan Herald (DH)**, **Prajavani (PV)**, **Sudha** and **Mayura**. Guests can read three free articles. The fourth shows a preview, then an inline login wall. Login starts only from the wall or the counter banner; the plain header-login popup is in the separate `Login flow` folder.

- **Built with:** plain HTML, CSS and JavaScript, with no build step, dependencies or backend.
- **To run it:** open `index.html` in a browser. Some fonts load from Google Fonts, so they need an internet connection. The Prajavani fonts are included in the repo.
- **Simulated:** OTP sending and checking, Google sign-in, network errors and request limits. The prototype code doesn't save data or send form data anywhere, and refreshing resets everything.
- **Not secure:** the wall only hides content in the browser. Don't use it as real login or access control.
- **Hosting:** GitHub Pages publishes `main` at https://product-tpml.github.io/Loginwall2026-/.

## 2. Walkthrough

### Main journey

1. The page opens on article 1 as a DH guest, using V1 and the dark theme.
2. Scroll down more than 420px to show the **article counter**. It has to be triggered again on each article. Dismissing it only hides it for the current article.
3. Select **Read next article** or a related article card. Both just move to the next article in the sequence.

   | Article | Counter or wall |
   |---|---|
   | 1 | "3 free articles left" |
   | 2 | "2 free articles left" |
   | 3 | "Last free article" |
   | 4 | No counter. The intro and first body paragraph show, followed by the inline wall |

4. Log in from the wall, or open the login modal from the counter's **Log in** button. There's no header **Log in** button. Once the wall is showing, the **next article** button and related cards scroll back to the wall and focus its first field (or its **Log in** button on V2/V3); they don't open the modal.
5. After login, the full article appears, the counter and wall disappear, and a confirmation message shows. The stage label in the controls changes to "Signed in · Full access".

Closing the modal without logging in leaves article 4 locked.

### What each login option does

| Where | Action | Result |
|---|---|---|
| Inline wall | Enter mobile number, then **Get OTP** | Opens the modal at the OTP step |
| Inline wall | **Email** | Opens the modal at the email step |
| Inline wall or modal | **Google** | Logs in immediately (simulated) |
| Inline wall (V2/V3) | **Log in** | Opens the modal at the mobile number step |
| Counter banner | **Log in** | Opens the modal at the mobile number step |
| Locked **next article** button or related card | Select | Scrolls to the wall and focuses it. Doesn't open the modal |

The modal is a popup on desktop and a bottom sheet at **720px wide or less**. Close it with ×, Escape or a click on the backdrop. On mobile, you can also drag the handle down.

### Prototype controls

| Control | What it does |
|---|---|
| Brand buttons | Switch publication, including its language, logo, colours and images |
| **V1** | The only version button currently visible ([section 3](#3-brands-and-versions)) |
| **Go to login wall** | Signs out and jumps to article 4. Doesn't clear the form or OTP limits |
| **Restart** | Returns to article 1 as a guest, and clears the form and OTP limits. Keeps the selected brand, version and theme |
| **Next OTP request** | Simulates success, network failure, a 10s timeout, service unavailable or a 30s request limit |
| OTP step → **Prototype controls** | Simulates verification and resend errors, or skips the normal resend countdown |

Each simulated error applies to **one attempt**, then resets. Use **123456** as the OTP for both mobile and email.

### Quick check after a change

- [ ] Go from article 1 to the wall, log in with mobile, and check that the full article appears
- [ ] Log in with email and with Google
- [ ] Close the modal without logging in, and check that the article stays locked
- [ ] On the locked article, check **next article** and a related card scroll to the wall without opening the modal, and that there's no header **Log in** button
- [ ] Check an invalid phone number, an invalid email and a wrong OTP
- [ ] Check OTP expiry, resend, and the request and verification limits
- [ ] Repeat the affected steps for all four brands, checking Kannada text wrapping
- [ ] Check on desktop, at 720px and on a real phone with the **keyboard open**, which has needed several fixes
- [ ] Check keyboard-only use and the reduced-motion setting

## 3. Brands and versions

### Brands

| Key | Publication | Language | Main colour | Login images |
|---|---|---|---|---|
| `dh` | Deccan Herald | English | `#0079A0` | Heritage photos |
| `pv` | Prajavani | Kannada | `#942A2A` | Heritage photos |
| `sudha` | Sudha (weekly) | Kannada | `#6e1318` | 4 covers |
| `mayura` | Mayura (monthly) | Kannada | `#0f3d3b` | 2 covers, each used twice |

Sudha and Mayura **reuse Prajavani's text** except for `brand_name`, `since` and `statement`. Changes to other PV text also affect both magazines, unless you override them. Some messages are stored separately in `fieldMessage()` and `otpMessage()`.

### Wall versions

| Version | Inline wall | Benefits on mobile | Button in controls |
|---|---|---|---|
| **V1 (default)** | Mobile number form, with Google and Email below | No | **Visible** |
| V2 | Login button that opens the modal | Yes | Hidden |
| V3 | Login button that opens the modal | No | Hidden |
| V4 | Mobile number form, with Google and Email below | Yes | Hidden |
| V5 | Google first, then mobile number, then email | Yes | Hidden |

- **Desktop:** every version shows the image carousel instead of the benefits panel. Images change every 6 seconds.
- **Login modal images:** four images crossfade over 24 seconds. A constant 40% tint in the brand's main colour sits above them, with a dark gradient on top to help keep the white text readable (see I-09). As the images fade, more of the brand colour shows. The inline wall carousel is separate and has no tint.
- **Mobile:** the carousel is hidden. V2, V4 and V5 show the benefits panel.
- **V1 and V4 were swapped** on 2026-11-20 (`c9a988d`). Take care when reading older feedback or commits that mention either one.
- **V5:** the modal also puts Google first, and the marketing checkbox is hidden on both the wall and the modal.
- **To show a hidden version:** remove `hidden` from its button in `#versionSeg` in `index.html`.
- **Light theme:** some styles exist, but the theme controls are hidden. To show them, remove `hidden` from both `#themeSeg` and its **Light** button. Review the theme before using it.

## 4. Login and OTP rules

These are the **prototype's rules**, not confirmed production requirements.

| Area | Current behaviour |
|---|---|
| Free articles | 3 (`FREE_LIMIT`) |
| Mobile number | Indian numbers only: 10 digits, starting with 6–9. Spaces, `+91` and `0091` are removed, as is `91` from a pasted or autofilled 12-digit number, or `0` from an 11-digit one. This means a pasted landline number with its area code could pass as a mobile number |
| Starting digit error | Appears as soon as the current first digit isn't 6–9, and clears when it's fixed or the field is emptied |
| 10-digit error | Appears only when the user selects **Get OTP** or leaves the field with 1–9 digits, or deletes a digit from a full 10-digit number. Once shown, it stays while there are fewer than 10 digits and clears when the number reaches 10 again. Typing or pausing never triggers it. Emptying the field or replacing the whole number resets it. Before 2026-12-15 it also appeared 3 seconds after the 6th digit (see the decision log) |
| Showing phone errors | If both errors above apply, the starting digit error appears first. Required, country code and request errors appear alone. When the request limit ends, any validation errors that still apply come back. Connection, timeout and service errors clear on edit. Ignored input, such as a letter, doesn't change errors or timers |
| Phone errors when the popup opens or closes | Closing the popup or switching to email keeps the number, but clears its errors. They're checked again when the user edits the number, leaves the field or selects **Get OTP**. The wall keeps its own errors. **Restart** resets both |
| Mobile number limit | Keeps up to 10 digits, after removing a prefix listed above. Extra typed digits are ignored wherever the cursor is, with no error. If a pasted number is too long, only the first 10 digits are kept. Pasting a full number replaces whatever is in the field. Typing `91` without `+` counts as two of the 10 digits. A leading `0` also counts |
| Another country code | Shows an error as soon as it can't be `+91` or `0091`, except that a typed `0` shows the starting digit error and `00` shows the country error. While typing, `+` and `+9` show no error; leaving the field or selecting **Get OTP** does show one. The field keeps up to 10 digits and any leading `+`, so a shortened number can't pass as an Indian one |
| **Get OTP** buttons (modal mobile, modal email and wall) | Disabled and faded until their field has at least one character, and disabled without fading while their own request is loading. Ignored input doesn't count. Once `+91` is typed and removed, the mobile field is empty, so the button is disabled until the next digit. Selecting an enabled button with an invalid entry shows an error. The "Enter your mobile number" and "Enter your email address" errors remain in the code as a fallback, but normally can't appear |
| Email checks | Only run when the user selects **Get OTP** or presses Enter. Every format problem shows the same error. Editing clears it, but ignored input doesn't. It doesn't come back when the request limit ends. Closing the popup or switching to mobile keeps the email and clears the error. **Restart** clears both |
| Email format | One `@`, no spaces and up to 254 characters, with up to 64 before the `@`. After it, there must be at least two parts separated by dots, each up to 63 characters. The last part needs at least two characters and can't be only numbers. Dots and hyphens must be in valid positions. Only unaccented English letters, numbers and permitted symbols are accepted. Typos such as `gmial.com` aren't caught |
| Spaces in email | Typed spaces are ignored. Spaces, tabs and line breaks at the start or end of pasted or autofilled text are removed. Spaces in the middle of pasted or autofilled text stay, and show the email error on **Get OTP** |
| Request limit (simulated) | Blocks mobile and email requests on both the wall and modal for 30s. Buttons for filled-in fields stay enabled, but selecting one shows the limit message and doesn't send a request |
| Being offline | If the browser reports that it's offline, OTP requests, verification and resends fail. Google login still works |
| OTP entry | 6 digits, with paste and auto-advance. Filling the last empty box or pasting a full code **submits it automatically**. Users can also select **Verify** or press Enter |
| OTP cursor | Digits are entered in order, and users can't choose a box. Clicking, tapping or otherwise focusing any box moves the cursor to the next empty one, or the sixth when all are full. Users can click outside, and **Tab** leaves the boxes. The cursor returns to the right box after a resend request or failed verification |
| **Verify & Continue** button | Disabled and faded while all six boxes are empty, and disabled without fading while verification is loading. Clicking it while disabled moves the cursor out of the boxes, like clicking outside them. Enter does nothing while the boxes are empty. Once enabled, it shows an error if there are fewer than 6 digits, the code has expired or verification is locked. During the short resend request, selecting it does nothing |
| Wrong code | Stays visible. One Backspace in any box clears all six and returns to the first box. During normal entry, Backspace deletes one digit at a time |
| Network, timeout or service error | Keeps the code and doesn't retry automatically. Select **Verify** to try again |
| OTP expiry | 5 minutes |
| Wrong-code limit | The third wrong code blocks verification for 30s. Automatic submissions count, as does submitting the same wrong code again. A code entered during the block isn't submitted when it ends, so the user must select **Verify** |
| Resend countdown | 30s |
| Resend limit | Allows 3 successful resends in 5 minutes and blocks the fourth. The first OTP request doesn't count. The simulated limit normally lasts 60s |
| Changing the number or email | Attempt and resend limits are kept separately for each recipient until **Restart** or refresh. Requesting another code through **Edit** isn't counted as a resend |
| Loading time | Usually 0.9s, or 10s for a simulated timeout. Google is immediate |

**Consent and terms**

- All three marketing checkboxes (wall, modal mobile and modal email) are **ticked by default**.
- They work independently. Their values aren't copied between steps, saved or used during login. **Restart** ticks them all again.
- Terms and Privacy Policy links only appear on the modal's mobile/email entry step, and they're placeholders (`#`). See [section 6](#questions-to-decide).

## 5. Code map

| File or folder | What's in it |
|---|---|
| `index.html` | Page structure, controls, wall, modal, **base CSS and brand colours** |
| `prototype.css` | Later style overrides: versions, mobile layout, light theme, carousel and magazine styles |
| `prototype.js` | All text and behaviour, in one self-contained script |
| `assets/` | Logos, heritage photos, magazine covers, error icons and Prajavani fonts |
| `README.md` | Feature and demo notes |
| `architechture.md` | Short architecture notes and login entry points (the filename is misspelled; kept so links still work) |

### Where to make common changes

Search for these names. Line numbers would go out of date quickly.

| To change | Look for |
|---|---|
| Number of free articles | `FREE_LIMIT` in JS |
| Most English or Kannada text | `copy.dh` / `copy.pv` in JS |
| Magazine-specific text | `copy.sudha` / `copy.mayura` in JS |
| Wall and login headings | `wall_title` and `auth_title_*` in `copy`. `setHeading()` shows them, keeping each sentence on one line where it fits |
| Phone, email and OTP request errors | `fieldMessage()` |
| OTP verification and resend errors | `otpMessage()` |
| Validation | `parsePhone()` (removes prefixes), `normalizePhone()` (10-digit limit), `checkPhone()` (live phone checks; `submit` for **Get OTP**, `left` for leaving the field), `resetField()`, `validEmail()`, `cleanEmail()` (spaces). Extra typed digits and pasting are handled in the `entryFields` listeners |
| Showing one or two field errors | `showErrors()`, `fieldError()`, `field.error` (shows alone), `field.checks` (can show together), `.phone-errors` and `.field-error-row` in CSS |
| Simulated OTP requests | `requestOtp()` |
| OTP sessions, verification and resends | `otp()`, `verify()`, `$('resendLink').onclick` |
| OTP auto-submit and clearing a wrong code | `codeComplete()`, `codeWasComplete`, `codeRejected`, `clearCode()`, `deleteDigit()` and the OTP `oninput`, `onkeydown`, `onbeforeinput` and `onpaste` handlers |
| OTP cursor and entry order | `entryBox()`, `focusEntry()`, `setCode()`, the `#otpBoxes` `mousedown` handler, OTP `onfocus` handlers and `tabIndex` in `refreshOtpControls()` |
| Enabling or disabling buttons | `refreshEntryButtons()`, `refreshOtpControls()` |
| What appears on the page | `state`, `locked()`, `render()` |
| Moving between articles | `next()`. Once locked, it calls `goToWall()` instead of opening login |
| Opening and closing the modal | `login()`, `show()`, `hideDialogs()` |
| Login entry points and their text | `loginSources` (counter banner and wall **Log in** buttons only), `login(source)`, `ctx_wall` (currently blank). The wall's own form uses `wallSendOtp`, `wallEmail` and `wallGoogle*` handlers |
| Mobile keyboard and scrolling | `updateLoginViewport()` and `#loginOverlay` in CSS |
| When the counter appears | `onScroll()`, `armReveal()`, `revealCounter()` |
| Brand name in the header, language and logo | `brandMeta` in JS |
| Brand colours | `body[data-brand=...]` in `index.html`. Dark wall/counter backgrounds use `--nudge-background` in `prototype.css` |
| Login image tint, gradient and animation | `.splash-photos::after` (tint), `.login .splash::before` (gradient), `.sp-img` and `@keyframes spFade` in `prototype.css` |
| Version layouts | `data-version` in CSS and `formVersion` in `render()` |

### Before you edit

- **Update the cache version:** when you change `prototype.css` or `prototype.js`, update `?v=...` on its link in `index.html`. Both currently use `20261215-2`. Without this, people may see an old cached file.
- **Use `setHeading()` for the wall and login headings:** setting `textContent` directly removes the sentence spans, and two-sentence headings can then break after "Log in".
- **Keep the `mousedown` handler on the Get OTP and Verify buttons:** it keeps focus in the field while the button is pressed. Without it, an error can appear and move the button before the click registers.
- **Keep the press tracking (`pressing`, `endPress()`):** new phone errors wait until a click or tap ends, so they can't move a button before the click registers. On touch, `pointerup` comes before `mousedown` and `click`, so don't show errors on `pointerup`.
- **Keep the two phone error rows separate:** the 10-digit error always uses the second row, so screen readers only announce the row that changed.
- **Call `resetField()` after changing a phone field's value in code:** it updates the saved value and timer. Not needed if you trigger an `input` event instead.
- **Use `focusEntry()` for the OTP cursor:** don't focus a specific box. Call it after `refreshOtpControls()`, because disabled boxes can't be focused.
- **Keep the email field as `type="text"` with `inputmode="email"`:** `type="email"` hides outer spaces from the code and doesn't give it the cursor position, which `cleanEmail()` needs.
- **Call `refreshEntryButtons()` after changing a field's value in code:** it enables or disables **Get OTP**. The `pageshow` handler covers values the browser restores after a refresh.
- **Don't use `maxlength="10"` on phone fields:** it could cut off an autofilled `+91` number before the prefix is removed.
- **Check text contrast after changing the login image tint, gradient or photos:** aim for at least 4.5:1 for "SINCE" and tagline text. At 40%, "SINCE" text on mobile is below this for DH (3.9:1) and PV (4.3:1). See I-09.
- **Check for CSS overrides:** `prototype.css` loads after the styles in `index.html`, and has later overrides of its own. Check the whole file, especially the shared alignment and desktop carousel rules.
- **Update text in both languages:** most text is in `copy`, but some is in the error functions, `render()` or the HTML. Text in HTML elements with `data-i18n*` is normally replaced when the page loads.
- **Adding a brand:** update `copy`, `brandMeta`, the brand button, colours, both logo files, images and brand-specific CSS.
- **Adding a version:** update the button, the version CSS and, if it has a mobile form, `formVersion`. If it has a login button instead, check `goToWall()` focuses the right control.
- **Keeping both prototypes in step:** validation and popup/OTP code is the same as in `Login flow`. If you change it here, decide whether that prototype needs the same change.

## 6. Plans and open items

### Upcoming plans

**The repo doesn't include a roadmap.** Add agreed work here. The items further down came from the code review and **aren't approved plans**.

| ID | Plan | Why | Owner | Priority | Target date | Status |
|---|---|---|---|---|---|---|
| | _No plans added yet_ | | | | | |

Use IDs like `P-01`. **Status:** Proposed · Planned · In progress · In review · Done · Dropped

### Questions to decide

| ID | Question | Why it matters | Decision |
|---|---|---|---|
| Q-01 | Is V1 the final choice, or are V2–V5 still being considered? | Only V1 is visible, but the code for all five remains | Open |
| Q-02 | Should marketing consent be ticked by default? | A CSS comment mentions DPDP. Check with legal/privacy before using this in production | Open |
| Q-03 | Where should Terms and Privacy Policy links appear? | People who use mobile OTP or Google from the inline wall never see them | Open |
| Q-04 | Should V5 ask for marketing consent? | Its checkbox is hidden, but still ticked in the page code | Open |
| Q-05 | What is the approved marketing consent text? | DH's wall and modal mention product and offer updates. The Kannada wall instead mentions products and ways to support and enjoy the journalism, while its modal mentions products and offers | Open |
| Q-06 | Should the DH and Kannada wall headings match? | DH said "Log in for unlimited free access". The Kannada heading meant roughly "There's more to the story" | Yes. All brands use "Your next story awaits. Log in now." from 2026-12-07. The Kannada version is a draft (see I-12) |
| Q-07 | Which login, OTP and article limits should production use? | The limits in section 4 are only for the prototype | Open |

### Issues to review

| ID | Issue | Where | Status |
|---|---|---|---|
| I-01 | The Sudha (1965) and Mayura (1968) `since` years are marked as **placeholders** and need confirming | `copy.sudha`, `copy.mayura` | Open |
| I-02 | A space is missing in the Kannada "Last free article" text: `ಕೊನೆಯಉಚಿತ` should be `ಕೊನೆಯ ಉಚಿತ`. Affects PV, Sudha and Mayura | `copy.pv.counter_last` | Open |
| I-03 | V5's wall text only asks for a mobile number, although Google is the first option | `wall_lede`, `render()` | Open |
| I-04 | Sudha and Mayura use the same sample cricket articles as PV, not magazine content | `kannadaHeadlines`, `render()` | Open |
| I-05 | Mayura repeats two covers across four image slots | Mayura rules in `prototype.css` | Open |
| I-06 | Heritage photos are preloaded for every brand, but magazine covers aren't | `index.html` `<head>` | Open |
| I-07 | `legacy.jpg` isn't used and is identical to `floor.jpg` (about 516 KB each) | `assets/heritage/` | Open |
| I-08 | Some older text is no longer used, including `err_phone` (the old 10-digit error), `demo_otp`, `google_demo`, `already_member`, `foot`, `splash_tag` and, since the header button was removed, `my_account` | `copy` in JS | Open |
| I-09 | With the 40% login image tint, "SINCE" text on mobile is below the 4.5:1 contrast guideline for DH (3.9:1) and PV (4.3:1). Making the gradient slightly darker would help without changing the tint | `.login .splash::before` in `prototype.css` | Open |
| I-10 | The Kannada starting digit, 10-digit and email errors are drafts and need an editor's review | `phoneInvalid`, `phoneLength` and `emailInvalid` in `fieldMessage()` | Open |
| I-11 | On the dark wall, the disabled **Get OTP** button is hard to see, especially for Sudha and Mayura | `#wallSendOtp:disabled` in `prototype.css` | Open |
| I-12 | The Kannada wall and login heading, "ನಿಮ್ಮ ಮುಂದಿನ ಕಥೆ ಕಾಯುತ್ತಿದೆ. ಈಗಲೇ ಲಾಗಿನ್ ಮಾಡಿ.", is a draft and needs the editorial teams' review. Affects PV, Sudha and Mayura. On phones, the wide PV and Mayura logos leave about 120–190px beside the wall heading, so it takes 3–4 lines (5 at 320px wide). A shorter version would fit in fewer lines | `copy.pv.wall_title`, `copy.pv.auth_title_mobile` | Open |

## 7. Outdated docs and comments

These haven't been changed. Remove each row once its source is fixed.

| Source | What it says | What the code does |
|---|---|---|
| Comment by `prefillDemo()` in JS | Any 6-digit OTP works | Only `123456` works. The function clears fields; it doesn't fill them |
| Comment above `revealCounter()` in JS | The counter also appears after a set time | It only appears after scrolling |
| V1 and V4 comments in CSS | The labels use the old version numbers | The V1 rules are labelled V4, and the V4 mobile rules are labelled V1, because the versions were swapped |

## 8. Change log

Newest first. Earlier entries are **summarised from Git commit messages**, and later commits may have changed or removed that work. For full details, run `git log --stat` or `git show <commit>`.

### Not yet committed

_Nothing yet_

### Commit history

| Date | Changes | Commits |
|---|---|---|
| 2026-12-15 | **Split out the header-login popup** into the `Login flow` folder (cloned at `870a4ee`). This folder is now the wall journey only: removed the header **Log in** button; once article 4 is locked, **next article** and related cards scroll to the wall (`goToWall()`) instead of opening the modal. The counter's **Log in** button, wall versions, validation and popup/OTP behaviour are unchanged. Rewrote the README and architecture notes, which fixes their outdated rows in section 7. Tested in headless Chrome: 28 flow checks, and 28 validation scenarios identical to the pre-split code on the wall field and the popup; not on a real phone | _add hash_ |
| 2026-12-15 | Changed when the 10-digit error appears: only on **Get OTP**, on leaving the field with 1–9 digits, or when a digit is deleted from a full number, not 3 seconds after the 6th digit. It stays until there are 10 digits again; emptying the field resets it. Applies to the popup and wall fields, all brands. Tested in headless Chrome (23 cases), plus 28 scenarios that gave identical results on the popup and wall fields; not on a real phone | `870a4ee` |
| 2026-12-07 | Changed the wall and login heading to "Your next story awaits. Log in now." for all brands, with a draft Kannada version (I-12). Removed the OTP intro line. Headings now break between sentences. Testing notes are in the commit message | `bf024e0` |
| 2026-12-02 | Changed DH's English heading again, to "Login / Sign up. Your next story awaits." Kannada text is unchanged. Testing notes are in the commit message | `950a4cb` |
| 2026-12-02 | Changed DH's English heading to "Log in / Sign up to access unlimited free content", the mobile hint to "We'll send you…" and the OTP intro to "…back to trusted journalism." Kannada text is unchanged. Testing notes are in the commit message | `92c7d4e` |
| 2026-12-02 | Disabled **Verify & Continue** until at least one OTP digit is entered. Testing notes are in the commit message | `0fa0138` |
| 2026-12-01 | Changed the example in the email error to `name@example.com`, in English and Kannada (see I-10) | `b5c0402` |
| 2026-12-01 | Added live mobile number validation, with both errors shown together when both apply. Email is now only checked on **Get OTP** or Enter, with one new message and stricter format checks, and typed spaces are ignored. Disabled **Get OTP** until its field has a character (see I-10 and I-11). Testing notes are in the commit message | `d49c18c` |
| 2026-12-01 | Changed the main brand colours for Sudha (`#6e1318`) and Mayura (`#0f3d3b`), with matching shades, dark wall gradients and coloured logos. The login image tint is still 40%. Testing notes are in the commit message | `e61b48d` |
| 2026-11-30 | Reduced the login image tint from 60% to 40% (see I-09). Testing notes are in the commit message | `3ec8bb6` |
| 2026-11-30 | Added a constant 60% brand-colour tint over the login modal images and made the dark gradient lighter. The crossfade didn't change. Testing notes are in the commit message | `304f5f1` |
| 2026-11-30 | Kept Get OTP and Verify enabled, with errors shown when selected. Added OTP auto-submit and one-Backspace clearing for wrong codes. Limited phone numbers to 10 digits, made OTP entry sequential and fixed the cursor after a resend. Added `context.md` and updated the README. Testing notes are in the commit message | `313c09d` |
| 2026-11-27 | Updated the login wall, phone validation and OTP states, and added error icons | `8ea3b8e` |
| 2026-11-20 | Moved error styles to `prototype.css` to avoid caching problems. Removed the "Already a member" line and the space reserved for errors | `817440e`, `4102f73` |
| 2026-11-20 | Added Sudha and Mayura | `12349de` |
| 2026-11-20 | Fixed the mobile login sheet being cut off by the keyboard, and made the whole sheet scroll together | `72ea965`, `8c068c4` |
| 2026-11-20 | **Swapped the V1 and V4 layouts** | `c9a988d` |
| 2026-11-20 | Added V5 and the last-article counter, made Google and Email more prominent in V1–V4, and restored their marketing checkbox | `e3d3bb8`, `d9a186b`, `4088935` |
| 2026-11-17 | Updated consent, subtitle and wall text, and removed letter spacing (some of this has since changed; see section 7) | `b6f35a0`, `15aa119`, `7b2db61`, `5bcf1c0`, `83774a7` |
| 2026-11-09 | Redesigned the counter, updated the inline wall layout and relaxed the demo login rules (OTP checks have since changed) | `22f39e5` |
| 2026-11-06 | Updated the wall versions, close icon and OTP feedback. Fixed cancelled login actions, landscape access, and mobile sheet, keyboard and scrolling problems | `6edb847`, `89bba90`, `1ff40b0`, `e144e25`, `8a47fe8`, `e62ac37`, `10a0ada` |
| 2026-11-05 | Set up the repo, GitHub Pages files, inline wall versions and cache versioning | `054c902`, `147727c`, `d87eb02`, `c14e300` |

### Decision log

Record agreed decisions and the reasons for them. Commit messages alone don't confirm why a choice was made.

| Date | Decision | Why | Decided by | Related ID |
|---|---|---|---|---|
| 2026-11-30 | Keep **Get OTP** and **Verify & Continue** enabled, and show errors when they're selected | Users can select them at any point | Product (user request) | |
| 2026-11-30 | Submit the OTP automatically once all six digits are entered | Reason not recorded | Product (user request) | |
| 2026-11-30 | Keep a wrong OTP visible, and clear all six digits with one Backspace | Reason not recorded. Replaced the initial approach of clearing a wrong code straight away | Product (user request) | |
| 2026-11-30 | Limit the mobile number to 10 digits and ignore extra digits | Reason not recorded | Product (user request) | |
| 2026-11-30 | Make users enter OTP digits in order, with the cursor always in the next empty box | Make OTP entry easier to use | Product (user request) | |
| 2026-11-30 | Keep a constant brand-colour tint over the login images, with the photos still visible and the same crossfade | Show more of the brand colour. The 60% opacity and lighter gradient were chosen during implementation to balance brand colour, photo detail and readable text | Product (user request) | |
| 2026-11-30 | Reduce the login image tint from 60% to 40% | Looked better when compared with 60% | Product (user request) | I-09 |
| 2026-12-01 | Change the main colour to `#6e1318` for Sudha and `#0f3d3b` for Mayura, everywhere it's used | Reason not recorded. The main colours were supplied; the matching shades were chosen during implementation | Product (user request) | |
| 2026-12-01 | Check the starting digit straight away. Check for 10 digits 3 seconds after the 6th digit, then in real time. Show both errors together when both apply | Give users time to finish their number before the first 10-digit check | Product (user request) | |
| 2026-12-01 | Reaching 10 digits counts as the first check. Keep the 10-digit error down to 1 digit, and start over when the field is emptied. Leaving the field or selecting **Get OTP** skips the wait | Edge cases proposed and agreed before the change. Replacing the whole number also starts over; this was added during implementation for the same reason | Product (user approval), except replacing the whole number | |
| 2026-12-01 | Use the draft Kannada error text for now | Editors will check it later | Product (user approval) | I-10 |
| 2026-12-01 | Only check email on **Get OTP**, with one error message for every format problem. Ignore typed spaces | Reason for the timing not recorded. A single message was chosen over specific ones because the format example covers the basics | Product (user request) | |
| 2026-12-01 | Keep spaces in the middle of pasted emails and show an error on **Get OTP**. Reject one-character and number-only endings, and parts that are too long | Joining separate words could create a valid-looking email. Proposed and agreed before the change | Product (user approval) | |
| 2026-12-01 | Disable **Get OTP** until its field has at least one character. This replaces the 2026-11-30 decision to keep **Get OTP** enabled; **Verify & Continue** hasn't changed | Reason not recorded | Product (user request) | I-11 |
| 2026-12-02 | Disable **Verify & Continue** until at least one OTP digit is entered. This replaces the rest of the 2026-11-30 decision to keep it enabled | Reason not recorded | Product (user request) | |
| 2026-12-07 | Use "Your next story awaits. Log in now." as the wall and login heading for all brands, with a draft Kannada version. Remove the intro line from the OTP step | Final wording agreed. The editorial teams will check the Kannada draft | Product (user request) | Q-06, I-12 |
| 2026-12-15 | Show the 10-digit error only when **Get OTP** is selected or the field is left with fewer than 10 digits, or when a digit is deleted from a full 10-digit number. Keep it until the number has 10 digits again; emptying the field resets it. This replaces the 2026-12-01 decision on the 3-second wait. Leaving the field was briefly removed as a trigger, then restored on request | Reason not recorded | Product (user request) | |
| 2026-12-15 | Split the prototype into two folders: `Login flow` (header **Log in** only; no counter, wall or next article) and this folder (wall journey only). Here: remove the header **Log in** button, keep the counter's **Log in** button as it is, and once article 4 is locked make **next article** and related cards scroll to the wall instead of opening login. Keep the full git history in both | Review the plain login and the paywall login separately, with login in this folder starting from the wall. Validation and popup/OTP behaviour stay the same in both | Product (user request) | |

## 9. Keeping this file current

Update this file **in the same commit** as the related change:

1. Add the change to **Not yet committed** in section 8, including its plan, question or issue ID. After committing, move it to **Commit history**. You can add the commit hash in the next update.
2. Update any affected details in sections 2–5.
3. Update statuses in section 6, and add decisions to the decision log. Keep IDs the same and don't reuse them.
4. Remove fixed items from section 7.
5. After checking the file against the code, update **Last checked against the code** at the top. Note whether you also tested in a browser.

**Change entry template**

```md
- **YYYY-MM-DD:** What changed and why. (Related: P-01 / Q-01 / I-01)
  - Affects: brands, versions, desktop/mobile
  - Checked: what was tested, and how
```
