# Login nudge prototype

Open `index.html` in a browser. No installation or server is required.

- Switch between Deccan Herald and Prajavani using the prototype controls.
- Use the **V1 / V2 / V3** toggle to compare inline login walls: **V1** has mobile entry and benefits; **V2** has a login button and benefits; **V3** has a login button without the benefits panel. V2 and V3 open the existing login modal. The selected version stays selected when switching brands, themes, or restarting.
- The first article is already open. The bottom sheet shows two articles remaining.
- Use **Read next article** to finish the three-article allowance. Article four keeps its opening half visible, fades the preview into an inline login wall, and hides the remaining paragraphs until login.
- The wall stays inside the article on desktop and mobile. Its login button opens the desktop popup or mobile bottom sheet; closing that form leaves the article locked. Successful login reveals the remaining text.
- Get OTP is always enabled, except while a request is loading. Selecting it with an empty or invalid entry shows an error. Enter a 10-digit Indian mobile number starting with 6–9, or a valid email address, to request a code. Use **123456** to complete the demo. No SMS is sent.
- Phone fields accept pasted numbers with spaces or +91. Email addresses are trimmed; invalid entries show inline, accessible errors after leaving the field. Editing clears validation errors.
- Use **Next OTP request** in the prototype controls before opening login to simulate a network failure or a 30-second request limit. Each selection applies once. Network failures preserve the value for retry; request limits apply across phone/email and the inline wall. Restart clears the limit. Actual browser offline state also prevents sending.
- The same control also simulates a 10-second timeout or service unavailable response. Phone fields keep at most 10 digits, after removing a +91 or 0091 prefix (or 91 from a pasted or autofilled 12-digit number). Extra digits are ignored without an error. Unsupported country codes still show an error; invalid Indian number prefixes are checked on blur and submission.
- The desktop inline wall automatically crossfades heritage images every six seconds. Mobile hides the carousel, uses 16px horizontal padding, and wraps the left-aligned heading and subheading to fit the device width. Phone helper text is hidden for DH and PV; errors use a compact pink background on the dark wall.
- Email uses the same demo code, **123456**. Google offers an explicitly simulated sign-in.
- OTP: Verify is always enabled, except while verification is loading. Selecting it with fewer than six digits shows an error. Entering or pasting all six digits submits the code automatically. A wrong code stays visible, and one Backspace clears all six digits. Code paste and auto-advance are supported. Digits are entered in order: selecting any box moves the cursor to the next empty one, or to the last box when all six are full. Three incorrect attempts cause a 30-second verification lock; codes expire after five minutes. Resend starts a 30-second countdown, and a fourth successful-code request within five minutes is rate-limited. Editing a recipient preserves its existing limits until Restart.
- Open **Prototype controls** in the OTP screen to simulate incorrect/expired codes, verification limits, network failure, timeout, unavailable service, resend failure or resend limits. **Enable resend now (demo)** skips only the ordinary resend countdown, not rate limits. Verification and resend show loading indicators, block duplicate actions and preserve entered codes on request failures; a successful resend clears the digits and confirms the new code.
- Use **Restart** to return to the guest experience.
- At widths of 720px or below, login becomes a bottom sheet. Desktop uses a popup.

This is a browser-local interaction prototype, not production authentication or access control. Refreshing resets the session. Prajavani includes Kannada sample headlines, article text and authentication messages.

The supplied Figma file informed the colors, split login layout, counter and dark login wall. Brand logos, heritage photos, error icons and Kannada fonts are served from local assets. JavaScript syntax and the desktop/mobile interaction flows were checked in the browser.
