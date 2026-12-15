# Login wall prototype

Open `index.html` in a browser. No installation or server is required.

Live prototype: https://product-tpml.github.io/Loginwall2026-/ (GitHub Pages, published from `main`).

This is the **paywall journey**: guests read three free articles, a banner counts them down, and article four is locked behind an inline login wall. **Login starts only from the wall or the banner** — there's no Log in button in the header. The plain header-login popup is a separate prototype in the `Login flow` folder. The two were split on 2026-12-15 and share the same validation and popup/OTP behaviour.

- Use the prototype controls to switch between Deccan Herald, Prajavani, Sudha and Mayura. **V1** is the only wall version shown (V2–V5 remain in the code, hidden). **Go to login wall** jumps straight to article four; **Restart** returns to article one as a guest and clears the form and OTP limits.
- The first article is already open. Scroll down past 420px to show the banner ("3 free articles left"). It's a floating bar on desktop and a full-width bottom bar on mobile, and must be triggered again on each article. Its **Log in** button opens the login popup.
- Use **Read next article** (or a related article card) to move through the three free articles. Article four shows its opening, fades into the inline wall, and hides the rest until login.
- Once article four is locked, **Read next article** and the related cards scroll back to the wall and focus it, rather than opening login.
- On the wall, enter a mobile number and select **Get OTP** to open the popup at the OTP step, or choose **Google** or **Email**. Closing the popup leaves the article locked; logging in reveals the rest of it.
- The popup is a dialog on desktop and a bottom sheet at widths of 720px or below. Use **123456** as the OTP for mobile and email; no SMS or email is sent. Google sign-in is simulated and logs in immediately.
- **Get OTP** is disabled until its field has at least one character, and while a request is loading. Selecting it with an invalid entry shows an error.
- Phone numbers (wall and popup alike): 10 digits starting with 6–9. Pasted numbers with spaces, +91 or 0091 are cleaned up, and extra digits are ignored. The starting-digit error shows straight away. The 10-digit error shows only when you select Get OTP or leave the field with 1–9 digits, or delete a digit from a full number; it stays until there are 10 digits again, and emptying the field resets it. Other country codes show their own error.
- Email is only checked when you select Get OTP or press Enter. Typed spaces are ignored; spaces in the middle of pasted text show an error.
- Use **Next OTP request** in the prototype controls to simulate a network failure, a 10-second timeout, service unavailable or a 30-second request limit. Each selection applies once. The request limit applies to the wall and popup together.
- OTP: six boxes filled in order, with paste support. A full code submits automatically. A wrong code stays visible, and one Backspace clears it. Three wrong codes lock verification for 30 seconds, codes expire after five minutes, resend has a 30-second countdown, and a fourth resend within five minutes is blocked. Open **Prototype controls** on the OTP step to simulate verification and resend errors.
- Technical failures show a toast with **Retry**, which keeps what was entered. Validation and limit errors stay next to the field.
- The desktop wall crossfades heritage images every six seconds. Mobile hides the carousel.

This is a browser-local interaction prototype, not production authentication or access control. Refreshing resets the session. Prajavani, Sudha and Mayura use Kannada text.

See `context.md` for the full rules, code map, open questions and change history.
