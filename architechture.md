# Architecture

Browser-local login-wall prototype (no build step, no backend). On 2026-12-15 the header-login popup was split out into the `Login flow` folder; this folder keeps the wall journey. The structure didn't change.

- `index.html` – markup for the prototype controls, header, article page, counter banner, inline login wall, login popup (desktop dialog / mobile bottom sheet) and toast, plus base CSS and brand colours.
- `prototype.css` – later style overrides: wall versions, mobile layout, light theme, carousel and magazine styles; the login popup becomes a bottom sheet at widths <= 720px.
- `prototype.js` – one self-contained script: state, English/Kannada text, rendering, article sequence, field validation, simulated mobile/email OTP and Google flows.
- `assets/` – logos, heritage photos, magazine covers, error icons and Prajavani fonts.

## Entry points

Login starts only from the wall journey:

- **Inline wall** (article four): mobile **Get OTP** opens the popup at the OTP step; **Email** opens it at the email step; **Google** logs in; V2/V3's **Log in** button opens it at the mobile step.
- **Counter banner**: its **Log in** button opens the popup at the mobile step.
- `loginSources` maps the banner and wall buttons to `login('ctx_wall')`. There's no header button.
- Once article four is locked, `next()` calls `goToWall()`, so **Read next article** and related cards scroll back to the wall instead of opening login.

## Shared with the login flow prototype

Validation (`checkPhone()`, `requestOtp()`, `validEmail()` and related functions) and the popup/OTP logic are the same code as in `Login flow`. Keep them in step when either changes.
