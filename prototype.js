(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const FREE_LIMIT = 3; // number of free articles before the wall (supports 1–6+)
  const state = { brand: 'dh', theme: 'dark', version: 'v1', article: 0, signedIn: false, method: 'mobile', loginContext: null, dismissed: false, revealed: false };
  const headlines = [
    'Tendulkar-Anderson Trophy: New-look Team India ready for the big test',
    'Shubman Gill to lead with a plan: a new chapter for Indian cricket',
    'Bowling in pairs: India’s biggest strength in England',
    'The next generation steps up as India looks to the future'
  ];
  const kannadaHeadlines = [
    'ಭಾರತ ಕ್ರಿಕೆಟ್ ತಂಡಕ್ಕೆ ಹೊಸ ಅಧ್ಯಾಯ: ಯುವ ಆಟಗಾರರಿಗೆ ದೊಡ್ಡ ಸವಾಲು',
    'ಶುಭಮನ್ ಗಿಲ್ ನಾಯಕತ್ವದಲ್ಲಿ ಹೊಸ ಭರವಸೆಯೊಂದಿಗೆ ಭಾರತ',
    'ಇಂಗ್ಲೆಂಡ್ ಪ್ರವಾಸ: ಭಾರತದ ಬೌಲಿಂಗ್ ಪಡೆಯ ಮೇಲೆ ನಿರೀಕ್ಷೆ',
    'ಭಾರತೀಯ ಕ್ರಿಕೆಟ್: ಮುಂದಿನ ಪೀಳಿಗೆಯ ಆಟಗಾರರಿಗೆ ಅವಕಾಶ'
  ];
  // ---- Brand/language copy (dh = English, pv = Kannada) ----
  const copy = {
    dh: {
      brand_name: 'Deccan Herald',
      nav_home: 'Home', nav_india: 'India', nav_karnataka: 'Karnataka', nav_opinion: 'Opinion', nav_sports: 'Sports', nav_business: 'Business', nav_ent: 'Entertainment',
      login: 'Log in', my_account: 'My account ✓', email: 'Email',
      counter_tail: 'Log in for unlimited access', counter_close: 'Dismiss article counter',
      counter_left: 'free articles left', counter_left1: 'free article left', counter_last: 'Last free article',
      crumbs: 'Home › Sports › <b>Cricket</b>',
      deck: 'A new captain. A new generation. India’s young squad looks ahead to its next chapter.',
      byline: 'By Sidney Kiran &nbsp;·&nbsp; Updated 03 Nov 2026, 09:38 IST',
      hero_label: 'THE NEXT INNINGS', hero_cap: 'CRICKET · INDIA IN ENGLAND',
      free_account: 'FREE ACCOUNT', wall_title: 'Your next story awaits. Log in now.',
      wall_lede: 'You’ve read your {n} free articles. Enter your mobile number to keep reading {brand} - free.',
      wall_lede_login: 'You’ve read your {n} free articles. Log in to keep reading {brand} — free.',
      mobile_number: 'Mobile number', ph_mobile: 'Enter mobile number', err_phone: 'Enter a valid 10-digit mobile number',
      send_otp_arrow: 'Get OTP', send_otp: 'Get OTP', already_member: 'Already a member?',
      continue_google: 'Continue with Google', or_mobile: 'or use your mobile number',
      wall_hint: 'We’ll text a one-time code — no password, no spam.',
      perks_head: 'What You\'ll Get:', perks: ['Unlimited free articles', 'Join the conversation', 'Newsletters for you'],
      keep_reading: 'Keep reading', next_read: 'Read next article →', next_locked: 'Log in to keep reading →',
      splash_tag: 'Stay curious.<br>Stay informed.<br>Stay with us.',
      splash_note: 'Independent journalism. Every perspective.<br>One free account opens it all.',
      explore_title: 'One login. The whole paper.',
      sections: ['India', 'Karnataka', 'Sports', 'Business', 'Opinion', 'Entertainment', 'Cricket', 'Technology'],
      since: 'SINCE 1948',
      statement: 'Journalism that holds power to account.',
      statement_sub: '',
      auth_title_mobile: 'Your next story awaits. Log in now.', auth_title_email: 'Continue with email',
      auth_title_otp_phone: 'Check your phone', auth_title_otp_inbox: 'Check your inbox',
      auth_intro_mobile: '',
      ctx_wall: '',
      auth_intro_email: '',
      tab_mobile: 'Mobile', otp_hint: 'We\'ll send you a 6-digit code to verify your number.', email_hint: 'We\'ll send you a 6-digit code to verify your email.',
      email_address: 'Email address', ph_email: 'Enter email id', err_email: 'Enter a valid email address',
      send_code: 'Get OTP', use_mobile: 'Use mobile number instead', other_ways: 'other ways to log in',
      google_demo: 'Google sign-in is simulated in this prototype.', demo_continue: 'Continue as demo reader →',
      otp_sent: 'Enter the 6-digit code sent to', edit: 'Edit', err_otp: 'Enter the complete 6-digit code.',
      verify: 'Verify & Continue', resend_q: 'Didn’t get a code?', resend_in: 'Resend in {s}s', resend_code: 'Resend code',
      support_title: 'Need help? Contact us',
      support_phone: '+91 9035267305', support_email: 'support@deccanherald.com',
      demo_otp: 'Prototype only · No code is sent. Enter any 6 digits.',
      consent: 'Send me updates about our products and offers',
      wall_consent: 'Send me updates about our products and offers.',
      terms: 'By continuing, you agree to our <a href="#">Terms &amp; Conditions</a> and <a href="#">Privacy Policy</a>.',
      foot: '<b>Your Login, Simplified</b> &nbsp;·&nbsp; One account for DH &amp; Prajavani',
      close_login: 'Close login',
      toast_login: 'You’re logged in. Keep exploring, it’s free.', toast_resent: 'A new code has been sent.'
    },
    pv: {
      brand_name: 'ಪ್ರಜಾವಾಣಿ',
      nav_home: 'ಮುಖಪುಟ', nav_india: 'ಭಾರತ', nav_karnataka: 'ಕರ್ನಾಟಕ', nav_opinion: 'ಅಭಿಪ್ರಾಯ', nav_sports: 'ಕ್ರೀಡೆ', nav_business: 'ವಾಣಿಜ್ಯ', nav_ent: 'ಮನರಂಜನೆ',
      login: 'ಲಾಗಿನ್', my_account: 'ನನ್ನ ಖಾತೆ ✓', email: 'ಇಮೇಲ್',
      counter_tail: 'ಅನಿಯಮಿತ ಓದಿಗೆ ಲಾಗಿನ್ ಮಾಡಿ', counter_close: 'ಲೇಖನ ಎಣಿಕೆ ಮುಚ್ಚಿ',
      counter_left: 'ಉಚಿತ ಲೇಖನಗಳು ಉಳಿದಿವೆ', counter_left1: 'ಉಚಿತ ಲೇಖನ ಉಳಿದಿದೆ', counter_last: 'ಕೊನೆಯಉಚಿತ ಲೇಖನ',
      crumbs: 'ಮುಖಪುಟ › ಕ್ರೀಡೆ › <b>ಕ್ರಿಕೆಟ್</b>',
      deck: 'ಹೊಸ ನಾಯಕ. ಹೊಸ ಪೀಳಿಗೆ. ಭಾರತದ ಯುವ ತಂಡ ಮುಂದಿನ ಅಧ್ಯಾಯದತ್ತ ದೃಷ್ಟಿ ನೆಟ್ಟಿದೆ.',
      byline: 'ಸಿಡ್ನಿ ಕಿರಣ್ ಅವರಿಂದ &nbsp;·&nbsp; ನವೀಕರಣ 03 ನವೆಂ 2026, 09:38 IST',
      hero_label: 'ಮುಂದಿನ ಇನ್ನಿಂಗ್ಸ್', hero_cap: 'ಕ್ರಿಕೆಟ್ · ಇಂಗ್ಲೆಂಡ್‌ನಲ್ಲಿ ಭಾರತ',
      free_account: 'ಉಚಿತ ಖಾತೆ', wall_title: 'ನಿಮ್ಮ ಮುಂದಿನ ಕಥೆ ಕಾಯುತ್ತಿದೆ. ಈಗಲೇ ಲಾಗಿನ್ ಮಾಡಿ.',
      wall_lede: 'ನೀವು ನಿಮ್ಮ {n} ಉಚಿತ ಲೇಖನಗಳನ್ನು ಓದಿದ್ದೀರಿ. {brand} ಓದುವುದನ್ನು ಮುಂದುವರಿಸಲು ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ — ಉಚಿತ.',
      wall_lede_login: 'ನೀವು ನಿಮ್ಮ {n} ಉಚಿತ ಲೇಖನಗಳನ್ನು ಓದಿದ್ದೀರಿ. {brand} ಓದುವುದನ್ನು ಮುಂದುವರಿಸಲು ಲಾಗಿನ್ ಮಾಡಿ — ಉಚಿತ.',
      mobile_number: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ', ph_mobile: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ', err_phone: 'ಮಾನ್ಯವಾದ 10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ',
      send_otp_arrow: 'OTP ಪಡೆಯಿರಿ', send_otp: 'OTP ಪಡೆಯಿರಿ', already_member: 'ಈಗಾಗಲೇ ಸದಸ್ಯರೇ?',
      continue_google: 'Google ಮೂಲಕ ಮುಂದುವರಿಯಿರಿ', or_mobile: 'ಅಥವಾ ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಬಳಸಿ',
      wall_hint: 'ಒಂದು-ಬಾರಿಯ ಕೋಡ್ ಕಳುಹಿಸುತ್ತೇವೆ — ಪಾಸ್‌ವರ್ಡ್ ಇಲ್ಲ, ಸ್ಪ್ಯಾಮ್ ಇಲ್ಲ.',
      perks_head: 'ನಿಮಗೆ ಸಿಗುವುದು:', perks: ['ಅನಿಯಮಿತ ಉಚಿತ ಲೇಖನಗಳು', 'ಚರ್ಚೆಯಲ್ಲಿ ಪಾಲ್ಗೊಳ್ಳಿ', 'ನಿಮಗಾಗಿ ಸುದ್ದಿಪತ್ರಗಳು'],
      keep_reading: 'ಓದುವುದನ್ನು ಮುಂದುವರಿಸಿ', next_read: 'ಮುಂದಿನ ಲೇಖನ ಓದಿ →', next_locked: 'ಓದಲು ಲಾಗಿನ್ ಮಾಡಿ →',
      splash_tag: 'ಕುತೂಹಲದಿಂದಿರಿ.<br>ಮಾಹಿತಿಯುತವಾಗಿರಿ.<br>ನಮ್ಮೊಂದಿಗಿರಿ.',
      splash_note: 'ಸ್ವತಂತ್ರ ಪತ್ರಿಕೋದ್ಯಮ. ಪ್ರತಿ ದೃಷ್ಟಿಕೋನ.<br>ಒಂದು ಉಚಿತ ಖಾತೆ ಎಲ್ಲವನ್ನೂ ತೆರೆಯುತ್ತದೆ.',
      explore_title: 'ಒಂದು ಲಾಗಿನ್. ಇಡೀ ಪತ್ರಿಕೆ.',
      sections: ['ಭಾರತ', 'ಕರ್ನಾಟಕ', 'ಕ್ರೀಡೆ', 'ವಾಣಿಜ್ಯ', 'ಅಭಿಪ್ರಾಯ', 'ಮನರಂಜನೆ', 'ಕ್ರಿಕೆಟ್', 'ತಂತ್ರಜ್ಞಾನ'],
      since: '1948 ರಿಂದ',
      statement: 'ಅಧಿಕಾರಸ್ಥರನ್ನು ಹೊಣೆಗಾರರನ್ನಾಗಿಸುವ ಪತ್ರಿಕೋದ್ಯಮ.',
      statement_sub: '',
      auth_title_mobile: 'ನಿಮ್ಮ ಮುಂದಿನ ಕಥೆ ಕಾಯುತ್ತಿದೆ. ಈಗಲೇ ಲಾಗಿನ್ ಮಾಡಿ.', auth_title_email: 'ಇಮೇಲ್‌ನೊಂದಿಗೆ ಮುಂದುವರಿಯಿರಿ',
      auth_title_otp_phone: 'ನಿಮ್ಮ ಫೋನ್ ನೋಡಿ', auth_title_otp_inbox: 'ನಿಮ್ಮ ಇನ್‌ಬಾಕ್ಸ್ ನೋಡಿ',
      auth_intro_mobile: '',
      ctx_wall: '',
      auth_intro_email: '',
      tab_mobile: 'ಮೊಬೈಲ್', otp_hint: 'ನಿಮ್ಮ ಸಂಖ್ಯೆ ಪರಿಶೀಲಿಸಲು 6-ಅಂಕಿಯ ಕೋಡ್ ಕಳುಹಿಸುತ್ತೇವೆ.', email_hint: 'ನಿಮ್ಮ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ಪರಿಶೀಲಿಸಲು 6 ಅಂಕಿಗಳ ಕೋಡ್ ಕಳುಹಿಸುತ್ತೇವೆ.',
      email_address: 'ಇಮೇಲ್ ವಿಳಾಸ', ph_email: 'ಇಮೇಲ್ ಐಡಿ ನಮೂದಿಸಿ', err_email: 'ಮಾನ್ಯವಾದ ಇಮೇಲ್ ವಿಳಾಸ ನಮೂದಿಸಿ',
      send_code: 'OTP ಪಡೆಯಿರಿ', use_mobile: 'ಬದಲಿಗೆ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಬಳಸಿ', other_ways: 'ಲಾಗಿನ್ ಮಾಡಲು ಇತರ ಮಾರ್ಗಗಳು',
      google_demo: 'ಈ ಪ್ರೊಟೊಟೈಪ್‌ನಲ್ಲಿ Google ಸೈನ್-ಇನ್ ಅನುಕರಣೆಯಾಗಿದೆ.', demo_continue: 'ಡೆಮೊ ಓದುಗರಾಗಿ ಮುಂದುವರಿಯಿರಿ →',
      otp_sent: 'ಈ ಸಂಖ್ಯೆಗೆ ಕಳುಹಿಸಿದ 6-ಅಂಕಿಯ ಕೋಡ್ ನಮೂದಿಸಿ', otp_sent_email: 'ಈ ಇಮೇಲ್‌ಗೆ ಕಳುಹಿಸಿದ 6-ಅಂಕಿಯ ಕೋಡ್ ನಮೂದಿಸಿ', edit: 'ಬದಲಿಸಿ', err_otp: 'ಪೂರ್ಣ 6-ಅಂಕಿಯ ಕೋಡ್ ನಮೂದಿಸಿ.',
      verify: 'ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಮುಂದುವರಿಯಿರಿ', resend_q: 'ಕೋಡ್ ಸಿಗಲಿಲ್ಲವೇ?', resend_in: '{s} ಸೆ.ನಲ್ಲಿ ಮರುಕಳುಹಿಸಿ', resend_code: 'ಕೋಡ್ ಮರುಕಳುಹಿಸಿ',
      support_title: 'ಸಹಾಯ ಬೇಕೇ? ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ',
      support_phone: '+91 9035267304', support_email: 'support@prajavani.net',
      demo_otp: 'ಪ್ರೊಟೊಟೈಪ್ ಮಾತ್ರ · ಯಾವ ಕೋಡ್ ಕಳುಹಿಸಲಾಗಿಲ್ಲ. ಯಾವುದೇ 6 ಅಂಕಿ ನಮೂದಿಸಿ.',
      consent: 'ನಮ್ಮ ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಕೊಡುಗೆಗಳ ಬಗ್ಗೆ ನನಗೆ ಮಾಹಿತಿ ಕಳುಹಿಸಿ',
      wall_consent: 'ನಮ್ಮ ಉತ್ಪನ್ನಗಳು ಹಾಗೂ ನಮ್ಮ ಪತ್ರಿಕೋದ್ಯಮವನ್ನು ಬೆಂಬಲಿಸಲು ಮತ್ತು ಆನಂದಿಸಲು ಇರುವ ಮಾರ್ಗಗಳ ಮಾಹಿತಿ ಪಡೆಯಿರಿ.',
      terms: 'ಮುಂದುವರಿಯುವ ಮೂಲಕ, ನೀವು ನಮ್ಮ <a href="#">ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು</a> ಹಾಗೂ <a href="#">ಗೌಪ್ಯತಾ ನೀತಿ</a>ಗೆ ಒಪ್ಪುತ್ತೀರಿ.',
      foot: '<b>ನಿಮ್ಮ ಲಾಗಿನ್, ಸರಳಗೊಳಿಸಲಾಗಿದೆ</b> &nbsp;·&nbsp; DH ಮತ್ತು ಪ್ರಜಾವಾಣಿಗೆ ಒಂದೇ ಖಾತೆ',
      close_login: 'ಲಾಗಿನ್ ಮುಚ್ಚಿ',
      toast_login: 'ನೀವು ಲಾಗಿನ್ ಆಗಿದ್ದೀರಿ. ಓದುವುದನ್ನು ಮುಂದುವರಿಸಿ, ಉಚಿತ.', toast_resent: 'ಹೊಸ ಕೋಡ್ ಕಳುಹಿಸಲಾಗಿದೆ.'
    }
  };
  // Kannada magazines under Prajavani — same structure; only logo/colors/brand copy differ.
  // Names + cadence from the Magazine repo (Sudha = weekly, Mayura = monthly).
  // `since` years are PLACEHOLDERS — the repo has no founding date; replace when confirmed.
  copy.sudha  = { ...copy.pv, brand_name: 'ಸುಧಾ',  since: '1965 ರಿಂದ', statement: 'ಕನ್ನಡದ ಜನಪ್ರಿಯ ವಾರಪತ್ರಿಕೆ.' };
  copy.mayura = { ...copy.pv, brand_name: 'ಮಯೂರ', since: '1968 ರಿಂದ', statement: 'ಕನ್ನಡದ ಸಾಹಿತ್ಯ ಮಾಸಪತ್ರಿಕೆ.' };
  // Per-brand masthead text, language, and logo asset key.
  const brandMeta = {
    dh:     { kn: false, mark: 'DH',        sub: 'DECCAN HERALD', logo: 'dh' },
    pv:     { kn: true,  mark: 'ಪ್ರಜಾವಾಣಿ',  sub: 'PRAJAVANI',     logo: 'pv' },
    sudha:  { kn: true,  mark: 'ಸುಧಾ',       sub: 'SUDHA',         logo: 'sudha' },
    mayura: { kn: true,  mark: 'ಮಯೂರ',      sub: 'MAYURA',        logo: 'mayura' }
  };
  const L = () => copy[state.brand];
  function applyI18n() {
    const d = L();
    document.querySelectorAll('[data-i18n]').forEach(el => { const v = d[el.dataset.i18n]; if (v != null) el.textContent = v; });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { const v = d[el.dataset.i18nHtml]; if (v != null) el.innerHTML = v; });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => { const v = d[el.dataset.i18nPh]; if (v != null) el.placeholder = v; });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => { const v = d[el.dataset.i18nAria]; if (v != null) el.setAttribute('aria-label', v); });
    setHeading($('wallTitle'), d.wall_title);
  }
  // Puts each sentence of a heading in its own span (`.sentence` in prototype.css), so
  // "Your next story awaits. Log in now." wraps between the sentences, not after "Log in".
  // A no-break space also keeps each sentence's last two words together, so a narrow
  // column can't leave "ಮಾಡಿ." alone on a line.
  function setHeading(el, text) {
    const parts = text.split('. ');
    el.replaceChildren(...parts.flatMap((part, i) => {
      const span = document.createElement('span');
      span.className = 'sentence';
      span.textContent = (i < parts.length - 1 ? part + '.' : part).replace(/ (\S+)$/, '\u00a0$1');
      return i ? [' ', span] : [span];
    }));
  }
  let timer, toastTimer, opener;
  const pendingActions = new Map();
  let toastRetryAction = null, toastRetrying = false;
  const TECHNICAL_ERRORS = new Set(['network', 'timeout', 'service', 'resendFailed']);
  const entryFields = [
    { input: 'phoneInput', row: 'phoneRow', errorId: 'phoneErr', button: 'sendOtp', method: 'mobile' },
    { input: 'wallPhone', row: 'wallPhoneRow', errorId: 'wallPhoneErr', button: 'wallSendOtp', method: 'mobile' },
    { input: 'emailInput', row: 'emailField', errorId: 'emailErr', button: 'emailContinue', method: 'email' }
  ];
  let requestBlockedUntil = 0, requestCooldown;
  function validEmail(value) {
    const parts = value.split('@');
    if (value.length > 254 || parts.length !== 2) return false;
    const [name, domain] = parts, labels = domain.split('.'), ending = labels[labels.length - 1];
    return name.length <= 64 && /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/.test(name)
      && labels.length >= 2 && labels.every(label => label.length <= 63 && /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/.test(label))
      && ending.length >= 2 && !/^\d+$/.test(ending);
  }
  const isTyped = e => ['insertText', 'insertCompositionText'].includes(e.inputType);
  // Ignores typed spaces, and removes spaces around pasted or autofilled text. Spaces inside pasted
  // text stay, so joining separate words can't turn them into a valid-looking email.
  function cleanEmail(input, before, e) {
    const value = input.value;
    if (!/\s/.test(value)) return;
    const afterCaret = value.slice(input.selectionEnd).trimEnd().length;
    let next = value;
    const typed = isTyped(e);
    if (typed || ['insertFromPaste', 'insertFromDrop'].includes(e.inputType)) {
      // Find the added text by comparing with the previous value.
      const shorter = Math.min(before.length, value.length);
      let start = 0, end = 0;
      while (start < shorter && before[start] === value[start]) start++;
      while (end < shorter - start && before[before.length - 1 - end] === value[value.length - 1 - end]) end++;
      const added = value.slice(start, value.length - end);
      const kept = typed ? added.replace(/\s+/g, '') : added.trim();
      // If only spaces were added, keep the previous value, even if text was selected.
      if (added && !kept) next = before;
      else next = value.slice(0, start) + kept + value.slice(value.length - end);
    }
    next = next.trim();
    if (next === value) return;
    input.value = next;
    const caret = Math.max(0, next.length - afterCaret);
    input.setSelectionRange(caret, caret);
  }
  function fieldMessage(key) {
    const kn = brandMeta[state.brand].kn;
    const messages = kn ? {
      requiredPhone: 'ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.', phoneLength: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯು ನಿಖರವಾಗಿ 10 ಅಂಕಿಗಳನ್ನು ಹೊಂದಿರಬೇಕು.',
      phoneInvalid: 'ಮಾನ್ಯವಾದ ಭಾರತೀಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ. ಇದು 6, 7, 8 ಅಥವಾ 9 ರಿಂದ ಪ್ರಾರಂಭವಾಗಬೇಕು.', requiredEmail: 'ನಿಮ್ಮ ಇಮೇಲ್ ವಿಳಾಸ ನಮೂದಿಸಿ.',
      phoneCountry: 'ಭಾರತೀಯ +91 ಮೊಬೈಲ್ ಸಂಖ್ಯೆಗಳನ್ನು ಮಾತ್ರ ಬೆಂಬಲಿಸಲಾಗುತ್ತದೆ.',
      phoneHint: '',
      emailInvalid: 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ. ಮಾದರಿ: name@example.com',
      timeout: 'ವಿನಂತಿಯ ಸಮಯ ಮೀರಿದೆ.',
      service: 'ಸೇವೆ ತಾತ್ಕಾಲಿಕವಾಗಿ ಲಭ್ಯವಿಲ್ಲ.',
      network: 'ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕವಿಲ್ಲ.',
      rate: 'ಹೆಚ್ಚಿನ ಪ್ರಯತ್ನಗಳು ನಡೆದಿವೆ. {s} ಸೆಕೆಂಡುಗಳ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
    } : {
      requiredPhone: 'Enter your mobile number.', phoneLength: 'Mobile Number should be exactly 10 digits',
      phoneInvalid: 'Enter a valid Indian Mobile Number. Starts with 6, 7, 8 or 9.', requiredEmail: 'Enter your email address.',
      phoneCountry: 'Only Indian mobile numbers with country code +91 are supported.',
      phoneHint: '',
      emailInvalid: 'Please enter a valid email address. Format: name@example.com',
      timeout: 'Request timed out.',
      service: 'Service temporarily unavailable.',
      network: 'No internet connection.',
      rate: 'Too many attempts. Please try again in {s}s.'
    };
    return messages[key].replace('{s}', Math.max(0, Math.ceil((requestBlockedUntil - Date.now()) / 1000)));
  }
  // field.error is a single message that shows alone. Phone fields also keep field.checks
  // (starting digit, length), which can show together when there is no field.error.
  function fieldError(field, key, retry) {
    if (TECHNICAL_ERRORS.has(key)) {
      toast(fieldMessage(key), 'error', retry);
      field.error = null;
    } else field.error = key;
    showErrors(field);
  }
  function showErrors(field) {
    // A new error can move buttons, so wait for the current press to finish (see endPress).
    if (pressing && field.method === 'mobile') return;
    const keys = field.error ? [field.error] : field.checks || [];
    // The length error always uses the second row, so screen readers only announce the row that changed.
    field.errorRows.forEach((row, i) => {
      const key = keys.find(k => (k === 'phoneLength' ? 1 : 0) === i);
      const message = key ? fieldMessage(key) : '';
      if (row.querySelector('span').textContent !== message) row.querySelector('span').textContent = message;
      row.querySelector('source').media = brandMeta[state.brand].kn ? '(max-width: 720px)' : 'not all';
      if (field.method === 'mobile') row.hidden = !key;
    });
    $(field.errorId).classList.toggle('show', keys.length > 0);
    if (field.method === 'mobile') $(field.input + 'Hint').hidden = keys.length > 0 || !fieldMessage('phoneHint');
    const invalid = keys.some(key => !['network', 'rate', 'timeout', 'service'].includes(key));
    $(field.row).classList.toggle('err', invalid);
    $(field.input).setAttribute('aria-invalid', String(invalid));
  }
  // Clears errors and timers but keeps the entered value. A full number counts as already checked,
  // so deleting a digit (e.g. after Edit on the OTP screen) shows the length error straight away.
  function resetField(field) {
    clearTimeout(field.lengthTimer);
    field.lengthTimer = null;
    field.checks = [];
    field.value = $(field.input).value;
    field.lengthChecked = /^\d{10}$/.test(field.value);
    fieldError(field, null);
  }
  let pressing = false, pressTimer;
  function endPress() {
    clearTimeout(pressTimer);
    if (!pressing) return;
    pressing = false;
    entryFields.forEach(showErrors);
  }
  // Touch sends pointerup before its mousedown and click, so track both sets of events.
  ['pointerdown', 'mousedown'].forEach(type => window.addEventListener(type, e => {
    if (e.button !== 0) return;
    clearTimeout(pressTimer);
    pressing = true;
  }, true));
  ['pointerup', 'mouseup'].forEach(type => window.addEventListener(type, e => {
    clearTimeout(pressTimer);
    pressTimer = setTimeout(endPress, ['touch', 'pen'].includes(e.pointerType) ? 400 : 0);
  }, true));
  // By the time click fires its target is fixed, so showing an error can no longer break it.
  ['click', 'pointercancel', 'contextmenu'].forEach(type => window.addEventListener(type, endPress, true));
  window.addEventListener('blur', e => { if (e.target === window) endPress(); });
  function refreshEntryButtons() {
    const blocked = Date.now() < requestBlockedUntil;
    entryFields.forEach(field => {
      const input = $(field.input), busy = pendingActions.has($(field.button));
      // Enabled from the first character, even if the entry is invalid: requestOtp() explains what is wrong.
      $(field.button).disabled = busy || !input.value;
      input.disabled = busy;
      if (field.method === 'mobile') {
        $(field.input + 'Hint').textContent = fieldMessage('phoneHint');
      }
      $(field.button).setAttribute('aria-busy', String(busy));
      if (blocked && !busy) field.error = 'rate';
      else if (field.error === 'rate' && !blocked) field.error = null;
      showErrors(field);
    });
  }
  function parsePhone(value) {
    const raw = value.trim();
    if (/^(?:\+|00)/.test(raw) && !/^(?:\+91|0091)/.test(raw)) return raw;
    let digits = raw.replace(/\D/g, '');
    if (/^\+91/.test(raw)) digits = digits.slice(2);
    else if (/^0091/.test(raw)) digits = digits.slice(4);
    else if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
    // Only a pasted or autofilled number can have 11 digits here; an 11th typed digit is ignored.
    if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
    return digits;
  }
  // Cap at 10 digits only after removing +91. Keep a leading + so a shortened
  // foreign number still fails validation instead of passing as an Indian one.
  function normalizePhone(value) {
    const phone = parsePhone(value);
    return (phone.startsWith('+') ? '+' : '') + phone.replace(/\D/g, '').slice(0, 10);
  }
  const LENGTH_CHECK_FROM = 6, LENGTH_CHECK_DELAY = 3000;
  // Updates a phone field's live checks. The first length check waits 3s from the 6th digit; typing
  // doesn't restart the wait. Reaching 10 digits counts as that first check. `now` skips the wait
  // (leaving the field or Get OTP). Emptying the field starts over.
  function checkPhone(field, now = false) {
    const value = field.value = $(field.input).value;
    const country = /^(?:\+|00)/.test(value);
    if (!value) field.lengthChecked = false;
    else if (!country && (now || value.length === 10)) field.lengthChecked = true;
    if (country || field.lengthChecked || value.length < LENGTH_CHECK_FROM) {
      clearTimeout(field.lengthTimer);
      field.lengthTimer = null;
    } else field.lengthTimer ??= setTimeout(() => checkPhone(field, true), LENGTH_CHECK_DELAY);
    field.checks = [];
    if (country) {
      // While typing, "+" and "+9" could still become +91.
      if (now || !/^\+9?$/.test(value)) field.checks.push('phoneCountry');
    } else if (value) {
      if (!/^[6-9]/.test(value)) field.checks.push('phoneInvalid');
      if (field.lengthChecked && value.length !== 10) field.checks.push('phoneLength');
    }
    showErrors(field);
  }
  function requestOtp(field, complete) {
    const input = $(field.input), button = $(field.button);
    if (pendingActions.has(button)) return;
    dismissTechnicalToast();
    if (Date.now() < requestBlockedUntil) { fieldError(field, 'rate'); return; }
    input.value = field.method === 'mobile' ? normalizePhone(input.value) : input.value.trim();
    const value = field.value = input.value;
    if (field.method === 'mobile') checkPhone(field, true);
    fieldError(field, field.method === 'mobile'
      ? (!value ? 'requiredPhone' : null)
      : (!value ? 'requiredEmail' : !validEmail(value) ? 'emailInvalid' : null));
    if (field.error || field.checks.length) { input.focus(); return; }
    const scenario = $('requestScenario').value;
    $('requestScenario').value = 'success';
    withBusy(button, () => {
      if (!navigator.onLine || scenario === 'network') fieldError(field, 'network', () => requestOtp(field, complete));
      else if (scenario === 'timeout' || scenario === 'service') fieldError(field, scenario, () => requestOtp(field, complete));
      else if (scenario === 'rate') {
        requestBlockedUntil = Date.now() + 30000;
        fieldError(field, 'rate');
        clearInterval(requestCooldown);
        requestCooldown = setInterval(() => {
          refreshEntryButtons();
          if (Date.now() >= requestBlockedUntil) clearInterval(requestCooldown);
        }, 1000);
      } else complete(value);
      refreshEntryButtons();
    }, scenario === 'timeout' ? 10000 : 900);
    refreshEntryButtons();
  }
  entryFields.forEach(field => {
    const errorBox = $(field.errorId);
    // Phone fields have a separate alert row for each error; email uses its box as the only row.
    field.errorRows = field.method === 'mobile' ? [0, 1].map(() => {
      const row = document.createElement('div');
      row.className = 'field-error-row';
      row.setAttribute('role', 'alert');
      row.setAttribute('aria-atomic', 'true');
      row.hidden = true;
      errorBox.append(row);
      return row;
    }) : [errorBox];
    field.errorRows.forEach(row => row.replaceChildren($('fieldErrorTemplate').content.cloneNode(true)));
    field.checks = [];
    const input = $(field.input);
    field.value = input.value;
    const allSelected = () => Boolean(input.value) && input.selectionStart === 0 && input.selectionEnd === input.value.length;
    input.addEventListener('beforeinput', e => {
      field.before = input.value;
      field.replacing = field.method === 'mobile' && /^insert/.test(e.inputType) && allSelected();
      // Some phone keyboards don't allow this to be cancelled; cleanEmail() handles those.
      if (field.method === 'email' && isTyped(e) && /^\s+$/.test(e.data || '')) e.preventDefault();
    });
    input.addEventListener('input', e => {
      dismissTechnicalToast();
      if (field.method === 'mobile') {
        // Ignore an extra character typed anywhere in a full number; trimming the end would change the number.
        if (isTyped(e) && /^\d{10}$/.test(field.before) && input.value.length > 10) {
          const caret = Math.max(0, input.selectionStart - (input.value.length - 10));
          input.value = field.before;
          input.setSelectionRange(caret, caret);
          return;
        }
        const value = normalizePhone(input.value);
        if (input.value !== value) input.value = value;
        const replacing = field.replacing;
        field.replacing = false;
        if (value === field.value) return; // ignored input, such as a letter
        if (replacing) resetField(field); // a new number, so start over
        field.error = null;
        checkPhone(field);
      } else {
        cleanEmail(input, field.value, e);
        if (input.value === field.value) return; // ignored input, such as a space
        field.value = input.value;
        fieldError(field, null); // email is only checked by requestOtp()
      }
      refreshEntryButtons();
    });
    if (field.method === 'mobile') input.addEventListener('blur', () => {
      // Leave empty fields quiet; explain incomplete numbers after leaving them.
      if (input.disabled || !input.value) return;
      checkPhone(field, true);
      refreshEntryButtons();
    });
    if (field.method === 'mobile') input.addEventListener('paste', e => {
      e.preventDefault();
      const number = normalizePhone(e.clipboardData.getData('text'));
      const start = input.selectionStart ?? input.value.length, end = input.selectionEnd ?? start;
      const room = 10 - (input.value.length - (end - start));
      const replacing = allSelected();
      // A complete number replaces the field; joining it to existing digits could form a different valid number.
      if (number.startsWith('+') || number.length === 10) input.value = number;
      else if (number && room > 0) input.setRangeText(number.slice(0, room), start, end, 'end');
      else return;
      field.replacing = replacing;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
  });
  // Browsers can restore field values after a refresh without an input event.
  window.addEventListener('pageshow', e => {
    if (e.persisted) return; // returning to a kept page: its state is already correct
    entryFields.filter(field => $(field.input).value !== field.value).forEach(resetField);
    refreshEntryButtons();
  });
  const locked = () => !state.signedIn && state.article >= FREE_LIMIT;
  function render() {
    const meta = brandMeta[state.brand], kn = meta.kn;
    const d = L();
    document.body.dataset.brand = state.brand;
    document.body.dataset.theme = state.theme;
    $('articleWall').dataset.version = state.version;
    $('loginOverlay').dataset.version = state.version;
    const formVersion = state.version === 'v1' || state.version === 'v4' || state.version === 'v5'; // mobile-form versions
    document.querySelectorAll('#versionSeg button').forEach(b => {
      const selected = b.dataset.version === state.version;
      b.classList.toggle('on', selected);
      b.setAttribute('aria-pressed', String(selected));
    });
    $('wallLogin').hidden = formVersion;
    document.documentElement.lang = kn ? 'kn' : 'en';
    document.querySelectorAll('#themeSeg button').forEach(b => b.classList.toggle('on', b.dataset.theme === state.theme));
    applyI18n();
    document.querySelectorAll('#brandSeg button').forEach(b => {
      b.classList.toggle('on', b.dataset.brand === state.brand);
      b.setAttribute('aria-pressed', String(b.dataset.brand === state.brand));
    });
    $('siteLogo').querySelector('.mark').textContent = meta.mark;
    $('siteLogo').querySelector('.sub').textContent = meta.sub;
    $('articleTitle').textContent = (kn ? kannadaHeadlines : headlines)[state.article % 4];
    $('crumbs').innerHTML = d.crumbs;
    $('articleDeck').textContent = d.deck;
    $('byline').innerHTML = d.byline;
    $('heroLabel').textContent = d.hero_label;
    $('heroCap').textContent = d.hero_cap;
    const whiteLogo = `assets/logos/${meta.logo}-logo.svg`;
    const brandLogo = `assets/logos/${meta.logo}-logo-brand.svg`;
    const wallLogoSrc = state.theme === 'light' ? brandLogo : whiteLogo; // brand-coloured in light, white on dark
    $('splashLogo').src = whiteLogo; $('splashLogo').alt = d.brand_name; // always white (dark heritage photos)
    ['wallLogo', 'illoLogo'].forEach(id => { $(id).src = wallLogoSrc; $(id).alt = d.brand_name; });
    $('splashSince').textContent = d.since;
    $('splashStatement').textContent = d.statement;
    $('splashStatementSub').textContent = d.statement_sub;
    $('wallCarouselSince').textContent = d.since;
    $('wallCarouselStatement').textContent = d.statement;
    $('wallCarousel').setAttribute('aria-label', kn ? 'ನಮ್ಮ ಕಥೆ' : 'Our story');
    $('wallLede').textContent = (formVersion ? d.wall_lede : d.wall_lede_login).replace('{brand}', d.brand_name).replace('{n}', FREE_LIMIT);
    $('perkList').innerHTML = d.perks.map(p => `<li><span aria-hidden="true">✓</span><span>${p}</span></li>`).join('');
    $('relatedGrid').innerHTML = (kn ? kannadaHeadlines : headlines).slice(1).map(h => `<button class="rel-card" data-next="1"><div class="thumb"></div><div class="t">${h}</div></button>`).join('');
    $('headerLogin').textContent = state.signedIn ? d.my_account : d.login;
    $('headerLogin').disabled = state.signedIn;
    const remaining = Math.max(FREE_LIMIT - state.article, 0);
    const current = Math.min(state.article + 1, FREE_LIMIT); // which free read we're on (1-based)
    $('counterCopy').textContent = remaining === 1 ? d.counter_last : `${remaining} ${d.counter_left}`;
    $('counterFill').style.width = (current / FREE_LIMIT * 100) + '%';
    $('counterBar').classList.toggle('last', remaining === 1);
    $('counterBar').classList.toggle('hide', state.signedIn || locked() || state.dismissed || !state.revealed);
    $('stageLabel').textContent = state.signedIn ? 'Signed in · Full access' : locked() ? `Login required · Article ${FREE_LIMIT + 1}` : `Guest · Article ${state.article + 1} of ${FREE_LIMIT}`;
    $('fadeLock').classList.toggle('locked', locked());
    $('articleWall').classList.toggle('grid-hidden', !locked());
    $('nextBtn').textContent = locked() ? d.next_locked : d.next_read;
    const body = $('fadeLock');
    body.innerHTML = kn ? '<p>ತಂಡದಲ್ಲಿ ಬದಲಾವಣೆ ಸಹಜ. ಹಿರಿಯ ಆಟಗಾರರ ನಿರ್ಗಮನದ ನಂತರ ಯುವ ಆಟಗಾರರಿಗೆ ತಮ್ಮ ಸಾಮರ್ಥ್ಯ ತೋರಿಸಲು ಇದು ಉತ್ತಮ ಅವಕಾಶವಾಗಿದೆ.</p><p>ಶುಭಮನ್ ಗಿಲ್ ಮತ್ತು ಇತರ ಯುವ ಆಟಗಾರರ ಮೇಲೆ ತಂಡ ಹೆಚ್ಚಿನ ನಿರೀಕ್ಷೆ ಇಟ್ಟಿದೆ. ಹೊಸ ಸವಾಲುಗಳನ್ನು ಎದುರಿಸಲು ತಂಡ ಸಜ್ಜಾಗಿದೆ.</p><p>ಬೌಲಿಂಗ್ ವಿಭಾಗದ ಪ್ರದರ್ಶನ ಈ ಸರಣಿಯಲ್ಲಿ ನಿರ್ಣಾಯಕವಾಗಲಿದೆ. ಸಂಘಟಿತ ಆಟದ ಮೂಲಕ ಉತ್ತಮ ಫಲಿತಾಂಶ ಪಡೆಯುವುದು ತಂಡದ ಗುರಿಯಾಗಿದೆ.</p>' : '<p>Transitions are an inevitable part of team sports. While the exits of established players leave a major void, they also present an opportunity for the next generation to step up.</p><p>The onus will be on the likes of Shubman Gill, Yashasvi Jaiswal and Rishabh Pant to shoulder the batting responsibilities carried by the senior players who have moved on.</p><p>The bowling unit remains a source of strength, but managing workloads across a long series will be a defining challenge for the team management.</p>';
    $('articleIntro').textContent = kn ? 'ಇಂಗ್ಲೆಂಡ್ ವಿರುದ್ಧದ ಟೆಸ್ಟ್ ಸರಣಿಯಲ್ಲಿ ಯುವ ಭಾರತ ತಂಡಕ್ಕೆ ತನ್ನ ಸಾಮರ್ಥ್ಯ ಸಾಬೀತುಪಡಿಸುವ ಅವಕಾಶ ದೊರೆತಿದೆ.' : 'India enters a new era as a young squad prepares for the challenge of a five-match Test series in England.';
    body.querySelectorAll('p').forEach((paragraph, index) => {
      paragraph.hidden = locked() && index > 0;
    });
    refreshEntryButtons();
  }
  // The overlay is the single scroll view. Its height follows the space above
  // the keyboard; the complete dialog scrolls together while the article stays locked.
  let viewportHeight = window.innerHeight, viewportWidth = window.innerWidth;
  let viewportFrame, loginPage, openingTimer;
  function updateLoginViewport(ensureVisible = false) {
    const overlay = $('loginOverlay');
    const viewport = window.visualViewport;
    const mobile = matchMedia('(max-width: 720px)').matches;
    if (window.innerWidth !== viewportWidth) {
      viewportWidth = window.innerWidth;
      viewportHeight = window.innerHeight;
    } else viewportHeight = Math.max(viewportHeight, window.innerHeight);
    const height = viewport?.height || window.innerHeight;
    overlay.style.setProperty('--login-viewport-height', `${height}px`);
    overlay.style.setProperty('--login-viewport-top', `${viewport?.offsetTop || 0}px`);
    if (!loginPage) return;
    const lockMobile = mobile && overlay.classList.contains('show');
    const wasLocked = document.body.classList.contains('login-scroll-locked');
    document.body.style.overflow = 'hidden';
    document.body.style.setProperty('--login-scroll-offset', `${-loginPage.scroll}px`);
    document.body.classList.toggle('login-scroll-locked', lockMobile);
    document.documentElement.classList.toggle('login-scroll-locked', lockMobile);
    if (wasLocked && !lockMobile) {
      window.scrollTo({ top: loginPage.scroll, behavior: 'instant' });
    }
    const keyboardHeight = Math.max(0, viewportHeight - height);
    if (ensureVisible !== true) return;
    cancelAnimationFrame(viewportFrame);
    viewportFrame = requestAnimationFrame(() => {
      if (!loginPage || !overlay.classList.contains('show')) return;
      if (!mobile || keyboardHeight <= 120 || viewport?.scale > 1 || !overlay.classList.contains('scroll-ready')) return;
      const sheet = overlay.querySelector('.login');
      if (!sheet.classList.contains('sheet-in')) return;
      const isOtp = !$('stepOtp').classList.contains('grid-hidden');
      const fields = $(isOtp ? 'otpBoxes' : state.method === 'mobile' ? 'phoneRow' : 'emailField').getBoundingClientRect();
      const button = $(isOtp ? 'verifyOtp' : state.method === 'mobile' ? 'sendOtp' : 'emailContinue').getBoundingClientRect();
      const bottom = (viewport?.offsetTop || 0) + height - 12;
      const top = (viewport?.offsetTop || 0) + 12;
      // Scroll the outer view only. The browser clamps it to the dialog's top
      // and bottom, with no spacer or separate scroll area inside the sheet.
      if (button.bottom > bottom) overlay.scrollTop += Math.min(button.bottom - bottom, Math.max(0, fields.top - top));
      else if (fields.top < top) overlay.scrollTop -= top - fields.top;
    });
  }
  window.visualViewport?.addEventListener('resize', () => updateLoginViewport(true));
  window.visualViewport?.addEventListener('scroll', () => updateLoginViewport());
  window.addEventListener('resize', () => updateLoginViewport(true));
  $('loginOverlay').addEventListener('focusin', () => updateLoginViewport(true));
  $('loginOverlay').querySelector('.login').addEventListener('transitionend', e => {
    if (e.target.classList.contains('login') && e.propertyName === 'transform' && e.target.classList.contains('sheet-in')) {
      $('loginOverlay').classList.add('scroll-ready');
      updateLoginViewport(true);
    }
  });
  function hideDialogs(restore = false) {
    resetField(entryFields[0]); // stop the popup's length timer; must run before the refresh in cancelPendingActions
    cancelPendingActions();
    const page = loginPage;
    const restorePage = document.body.classList.contains('login-scroll-locked');
    cancelAnimationFrame(viewportFrame);
    clearTimeout(openingTimer);
    document.querySelectorAll('.overlay').forEach(el => { el.classList.remove('show', 'scroll-ready'); el.scrollTop = 0; });
    document.querySelectorAll('.login').forEach(el => { el.classList.remove('sheet-in'); el.style.transform = ''; el.style.transition = ''; });
    document.body.style.overflow = '';
    document.body.classList.remove('login-scroll-locked');
    document.documentElement.classList.remove('login-scroll-locked');
    document.body.style.removeProperty('--login-scroll-offset');
    loginPage = null;
    if (restorePage && page) window.scrollTo({ top: page.scroll, behavior: 'instant' });
    document.querySelector('main').inert = false;
    clearInterval(timer);
    if (restore && opener?.isConnected) opener.focus({ preventScroll: true });
  }
  function show(id, initialFocus) {
    hideDialogs();
    opener = document.activeElement;
    loginPage = { scroll: window.scrollY };
    $(id).classList.add('show');
    updateLoginViewport();
    document.querySelector('main').inert = true;
    // Mobile sheet: slide up smoothly. Lay it off-screen, let the browser settle, then transition in.
    const sheet = $(id).querySelector('.login');
    if (sheet) { void sheet.offsetHeight; requestAnimationFrame(() => requestAnimationFrame(() => sheet.classList.add('sheet-in'))); }
    // Also finish opening when reduced motion suppresses transitionend.
    openingTimer = setTimeout(() => {
      if ($(id).classList.contains('show')) {
        $(id).classList.add('scroll-ready');
        updateLoginViewport(true);
      }
    }, 500);
    // Focusing an off-screen sheet must not scroll its overlay into view early.
    requestAnimationFrame(() => (initialFocus || $(id).querySelector('input:not([hidden]), button')).focus({ preventScroll: true }));
  }
  // Simulated network latency so submit actions show a spinner (and block double-taps).
  function cancelPendingActions() {
    if ($('toast').dataset.type === 'error') dismissToast();
    pendingActions.forEach((timeout, btn) => {
      clearTimeout(timeout);
      btn.classList.remove('btn-loading');
      btn.disabled = false;
    });
    pendingActions.clear();
    refreshEntryButtons();
    refreshOtpControls();
  }
  function withBusy(btn, done, delay = 900) {
    if (btn.classList.contains('btn-loading')) return;
    btn.classList.add('btn-loading'); btn.disabled = true;
    const timeout = setTimeout(() => {
      if (pendingActions.get(btn) !== timeout) return;
      pendingActions.delete(btn);
      btn.classList.remove('btn-loading'); btn.disabled = false;
      done();
      if (toastRetrying && !pendingActions.size) dismissToast();
    }, delay);
    pendingActions.set(btn, timeout);
  }
  function setMethod(method) {
    cancelPendingActions();
    state.method = method;
    $('mobilePane').classList.toggle('grid-hidden', method !== 'mobile');
    $('emailPane').classList.toggle('grid-hidden', method !== 'email');
    $('emailOption').classList.toggle('grid-hidden', method === 'email');
    $('mobileSwitch').classList.toggle('grid-hidden', method !== 'email');
    $('stepEnter').classList.remove('grid-hidden');
    $('stepOtp').classList.add('grid-hidden');
    setHeading($('authTitle'), method === 'mobile' ? L().auth_title_mobile : L().auth_title_email);
    $('authIntro').hidden = false;
    $('authIntro').textContent = (state.loginContext && L()[state.loginContext]) || (method === 'mobile' ? L().auth_intro_mobile : L().auth_intro_email);
    document.querySelectorAll('#loginOverlay .err-msg').forEach(el => el.classList.remove('show'));
    document.querySelectorAll('#loginOverlay .err').forEach(el => el.classList.remove('err'));
    entryFields.filter(field => field.input !== 'wallPhone').forEach(resetField);
    refreshEntryButtons();
    clearInterval(timer);
  }
  // `source` picks the context line shown under the title (a key into the i18n strings); omit for the generic login.
  function login(source) { state.loginContext = source || null; setMethod('mobile'); show('loginOverlay'); }
  function closeLogin() { hideDialogs(true); }
  function next() {
    if (locked()) { login('ctx_wall'); return; }
    state.article++;
    state.dismissed = false;
    armReveal(); // each article re-earns the counter (matches real per-page loads)
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  $('brandSeg').onclick = e => { const b = e.target.closest('[data-brand]'); if (b) { dismissToast(); state.brand = b.dataset.brand; render(); } };
  $('themeSeg').onclick = e => { const b = e.target.closest('[data-theme]'); if (b) { state.theme = b.dataset.theme; render(); } };
  $('versionSeg').onclick = e => { const b = e.target.closest('[data-version]'); if (b) { state.version = b.dataset.version; render(); } };
  $('nextBtn').onclick = next;
  $('relatedGrid').onclick = e => { if (e.target.closest('[data-next]')) next(); };
  const loginSources = { counterLogin: 'ctx_wall', headerLogin: null, wallLogin: 'ctx_wall' };
  Object.keys(loginSources).forEach(id => $(id).onclick = () => login(loginSources[id]));
  // Inline phone capture on the article-4 wall -> opens the focused modal straight on the OTP step.
  function openOtpStep(method, value, target) {
    state.method = method;
    $(method === 'mobile' ? 'phoneInput' : 'emailInput').value = value;
    setMethod(method);
    show('loginOverlay', inputs[0]);
    otp(target);
  }
  $('wallPhone').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('wallSendOtp').click(); } };
  $('wallSendOtp').onclick = () => {
    requestOtp(entryFields[1], number => openOtpStep('mobile', number, '+91 ' + number.slice(0, 5) + ' ' + number.slice(5)));
  };
  $('wallGoogle').onclick = success;
  $('wallGooglePrimary').onclick = success;
  $('wallEmail').onclick = () => { login('ctx_wall'); setMethod('email'); $('emailInput').focus(); };
  $('counterClose').onclick = () => { state.dismissed = true; render(); };
  $('loginClose').onclick = closeLogin;
  $('loginOverlay').onclick = e => { if (e.target === $('loginOverlay')) closeLogin(); };
  // Only the handle dismisses on drag; the heritage band allows page scrolling.
  (() => {
    const sheet = document.querySelector('.login');
    const grip = sheet.querySelector('.handle');
    let startY = null, dy = 0;
    const mobile = () => matchMedia('(max-width: 720px)').matches;
    grip.addEventListener('pointerdown', e => {
      if (!mobile()) return;
      startY = e.clientY; dy = 0;
      sheet.style.transition = 'none';
      grip.setPointerCapture(e.pointerId);
    });
    grip.addEventListener('pointermove', e => {
      if (startY === null) return;
      dy = Math.max(0, e.clientY - startY);
      sheet.style.transform = `translateY(${dy}px)`;
    });
    const end = () => {
      if (startY === null) return;
      const close = dy > 110;
      sheet.style.transition = 'transform .28s cubic-bezier(.3,.8,.35,1)';
      sheet.style.transform = close ? 'translateY(100%)' : 'translateY(0)';
      if (close) setTimeout(() => { sheet.style.transition = ''; sheet.style.transform = ''; closeLogin(); }, 260);
      else setTimeout(() => { sheet.style.transition = ''; sheet.style.transform = ''; }, 280);
      startY = null;
    };
    grip.addEventListener('pointerup', end);
    grip.addEventListener('pointercancel', end);
  })();
  $('emailOption').onclick = () => { setMethod('email'); $('emailInput').focus(); };
  $('mobileSwitch').onclick = () => { setMethod('mobile'); $('phoneInput').focus(); };
  const inputs = [...$('otpBoxes').querySelectorAll('input')];
  const codeComplete = () => inputs.every(i => /^\d$/.test(i.value));
  const enteredCode = () => inputs.map(i => i.value).join('');
  // Digits always fill left to right. The only box that takes focus is the next empty one (the last box when full).
  const entryBox = () => inputs.find(i => !i.value) || inputs[5];
  function focusEntry() {
    const box = entryBox();
    box.focus({ preventScroll: true });
    box.setSelectionRange(box.value.length, box.value.length);
  }
  function setCode(digits) {
    inputs.forEach((input, i) => { const digit = digits[i] || ''; if (input.value !== digit) input.value = digit; });
  }
  $('otpBoxes').addEventListener('mousedown', e => {
    // Let the browser handle a tap on the empty entry box; send any other tap there.
    if (e.target === entryBox() && !e.target.value) return;
    e.preventDefault();
    focusEntry();
  });
  let codeRejected = false; // a wrong code is still showing
  let codeWasComplete = false; // as of the last refresh; lets auto-submit fire only when the code becomes complete
  // Keep focus in the field while a submit button is pressed. Otherwise the blur error
  // appears mid-click, moves the button, and the click can miss it.
  [...entryFields.map(field => field.button), 'verifyOtp'].forEach(id => $(id).addEventListener('mousedown', e => e.preventDefault()));
  const otpSessions = new Map();
  let activeChallenge = null, otpErrorKey = null, resendErrorKey = null;
  ['otpErr', 'otpResendErr'].forEach(id => $(id).replaceChildren($('fieldErrorTemplate').content.cloneNode(true)));
  inputs.forEach(input => { input.setAttribute('aria-describedby', 'otpErr'); input.autocomplete = 'one-time-code'; });
  function otpMessage(key) {
    const messages = brandMeta[state.brand].kn ? {
      incomplete: 'ಪೂರ್ಣ 6-ಅಂಕಿಯ ಕೋಡ್ ನಮೂದಿಸಿ.', incorrect: 'ನೀವು ನಮೂದಿಸಿದ ಕೋಡ್ ತಪ್ಪಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      expired: 'ಈ ಕೋಡ್ ಅವಧಿ ಮುಗಿದಿದೆ. ಹೊಸ ಕೋಡ್ ಪಡೆಯಿರಿ.',
      verifyLimit: 'ಹೆಚ್ಚಿನ ತಪ್ಪು ಪ್ರಯತ್ನಗಳು ನಡೆದಿವೆ. {s} ಸೆಕೆಂಡುಗಳ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      network: 'ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕವಿಲ್ಲ.',
      timeout: 'ವಿನಂತಿಯ ಸಮಯ ಮೀರಿದೆ.',
      service: 'ಸೇವೆ ತಾತ್ಕಾಲಿಕವಾಗಿ ಲಭ್ಯವಿಲ್ಲ.',
      resendFailed: 'ಕೋಡ್ ಮತ್ತೆ ಕಳುಹಿಸಲಾಗಲಿಲ್ಲ.',
      resendLimit: 'ಹೆಚ್ಚಿನ ಕೋಡ್ ವಿನಂತಿಗಳು ಬಂದಿವೆ. {s} ಸೆಕೆಂಡುಗಳ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
    } : {
      incomplete: 'Enter the complete 6-digit code.', incorrect: 'The code you entered is incorrect. Try again.',
      expired: 'This code has expired. Request a new one.',
      verifyLimit: 'Too many incorrect attempts. Please try again in {s}s.',
      network: 'No internet connection.',
      timeout: 'Request timed out.',
      service: 'Service temporarily unavailable.',
      resendFailed: 'Couldn’t resend the code.',
      resendLimit: 'Too many code requests. Please try again in {s}s.'
    };
    const until = key === 'verifyLimit' ? activeChallenge?.verifyBlockedUntil : activeChallenge?.resendBlockedUntil;
    return messages[key].replace('{s}', Math.max(0, Math.ceil(((until || 0) - Date.now()) / 1000)));
  }
  function renderOtpError(id, key) {
    const el = $(id), message = key ? otpMessage(key) : '';
    if (el.querySelector('span').textContent !== message) el.querySelector('span').textContent = message;
    el.querySelector('source').media = brandMeta[state.brand].kn ? '(max-width: 720px)' : 'not all';
    el.classList.toggle('show', Boolean(key));
  }
  function refreshOtpControls() {
    const busy = pendingActions.has($('verifyOtp')) || pendingActions.has($('resendLink'));
    const now = Date.now(), c = activeChallenge;
    if (c && now >= c.verifyBlockedUntil && otpErrorKey === 'verifyLimit') { otpErrorKey = null; c.attempts = 0; }
    if (c && now >= c.resendBlockedUntil && resendErrorKey === 'resendLimit') resendErrorKey = null;
    if (c && now >= c.expiresAt && !busy && !['verifyLimit', 'expired'].includes(otpErrorKey)) otpErrorKey = 'expired';
    // Enabled from the first digit, even if the code is incomplete: verify() explains what is wrong.
    $('verifyOtp').disabled = pendingActions.has($('verifyOtp')) || inputs.every(i => !i.value);
    codeWasComplete = codeComplete();
    if (inputs.every(i => !i.value)) codeRejected = false;
    inputs.forEach(input => {
      input.disabled = busy;
      input.tabIndex = input === entryBox() ? 0 : -1; // Tab leaves the code instead of moving between boxes
      input.setAttribute('aria-invalid', String(['incomplete', 'incorrect', 'expired'].includes(otpErrorKey)));
    });
    $('otpEdit').disabled = busy;
    const resendWait = c ? Math.max(0, Math.ceil((Math.max(c.resendReadyAt, c.resendBlockedUntil) - now) / 1000)) : 0;
    $('resendLink').disabled = !c || busy || resendWait > 0;
    if (!pendingActions.has($('resendLink'))) $('resendLink').textContent = resendWait > 0 ? L().resend_in.replace('{s}', resendWait) : L().resend_code;
    ['verifyOtp', 'resendLink'].forEach(id => $(id).setAttribute('aria-busy', String(pendingActions.has($(id)))));
    renderOtpError('otpErr', otpErrorKey);
    renderOtpError('otpResendErr', resendErrorKey);
    renderOtpSupport();
  }
  // Static support line shown below Verify so a reader always has the brand's
  // contact in reach. Re-read from L() each time so it stays correct across
  // brand/language switches.
  function renderOtpSupport() {
    const d = L(), phone = d.support_phone, email = d.support_email;
    $('otpSupport').querySelector('.otp-support-title').textContent = d.support_title;
    const emailLink = $('otpSupportEmail'), phoneLink = $('otpSupportPhone');
    emailLink.href = 'mailto:' + email; emailLink.querySelector('span').textContent = email;
    phoneLink.href = 'https://wa.me/' + phone.replace(/\D/g, ''); phoneLink.querySelector('span').textContent = phone;
    fitOtpSupport();
  }
  // Keep the two contact pills on one row. If the full text (never truncated)
  // doesn't fit, first drop the icons to reclaim space; if it still overflows,
  // stack them vertically. Re-measured on render and resize.
  function fitOtpSupport() {
    const row = $('otpSupport').querySelector('.otp-support-row');
    if (!row) return;
    row.classList.remove('is-noicons', 'is-stacked');
    const fits = () => row.scrollWidth <= row.clientWidth;
    if (row.clientWidth === 0 || fits()) return; // hidden or already fine
    row.classList.add('is-noicons');
    if (fits()) return;
    row.classList.add('is-stacked');
  }
  window.addEventListener('resize', fitOtpSupport);
  function codeEdited() {
    dismissTechnicalToast();
    if (!['verifyLimit', 'expired'].includes(otpErrorKey)) otpErrorKey = null;
    $('otpResendStatus').hidden = true;
    refreshOtpControls();
  }
  function clearCode() { setCode(''); codeEdited(); focusEntry(); }
  function deleteDigit() {
    if (codeRejected) { clearCode(); return; }
    if (!enteredCode()) return;
    setCode(enteredCode().slice(0, -1));
    codeEdited();
    focusEntry();
  }
  function countdown() {
    clearInterval(timer);
    refreshOtpControls();
    timer = setInterval(refreshOtpControls, 1000);
  }
  function otp(target) {
    const key = state.method + ':' + target;
    if (!otpSessions.has(key)) otpSessions.set(key, { attempts: 0, verifyBlockedUntil: 0, resendBlockedUntil: 0, resends: [] });
    activeChallenge = otpSessions.get(key);
    activeChallenge.expiresAt = Date.now() + 5 * 60 * 1000;
    activeChallenge.resendReadyAt = Date.now() + 30000;
    otpErrorKey = Date.now() < activeChallenge.verifyBlockedUntil ? 'verifyLimit' : null;
    resendErrorKey = Date.now() < activeChallenge.resendBlockedUntil ? 'resendLimit' : null;
    inputs.forEach(i => i.value = '');
    $('otpResendStatus').hidden = true;
    $('otpTarget').textContent = target;
    document.querySelector('[data-i18n="otp_sent"]').textContent = state.method === 'email' ? (L().otp_sent_email || L().otp_sent) : L().otp_sent;
    $('stepEnter').classList.add('grid-hidden');
    $('stepOtp').classList.remove('grid-hidden');
    setHeading($('authTitle'), state.method === 'mobile' ? L().auth_title_otp_phone : L().auth_title_otp_inbox);
    // The OTP step has no intro line. Hiding it puts the code line right under the title.
    $('authIntro').textContent = ''; $('authIntro').hidden = true;
    countdown(); inputs[0].focus({ preventScroll: true });
    updateLoginViewport(true);
  }
  $('sendOtp').onclick = () => {
    requestOtp(entryFields[0], number => otp('+91 ' + number.slice(0, 5) + ' ' + number.slice(5)));
  };
  $('emailContinue').onclick = () => {
    requestOtp(entryFields[2], email => otp(email));
  };
  $('otpEdit').onclick = () => { setMethod(state.method); $(state.method === 'mobile' ? 'phoneInput' : 'emailInput').focus(); };
  inputs.forEach((input, index) => {
    input.setAttribute('aria-label', `Verification code digit ${index + 1}`);
    input.onfocus = () => { if (input !== entryBox()) focusEntry(); };
    input.onkeydown = e => { if (e.key === 'Backspace') { e.preventDefault(); deleteDigit(); } };
    // Android keyboards may not report Backspace in keydown, so also catch the deletion itself.
    input.onbeforeinput = e => { if (/^delete.*Backward$/.test(e.inputType) && e.cancelable) { e.preventDefault(); deleteDigit(); } };
    input.oninput = e => {
      if (codeRejected && e.inputType?.startsWith('delete')) { clearCode(); return; }
      input.value = input.value.replace(/\D/g, '').slice(-1);
      setCode(enteredCode()); // close any gap
      const justCompleted = codeComplete() && !codeWasComplete;
      codeEdited();
      focusEntry();
      if (justCompleted) verify();
    };
    input.onpaste = e => {
      e.preventDefault();
      const digits = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
      if (!digits) return;
      codeRejected = false;
      setCode(digits);
      codeEdited();
      focusEntry();
      if (codeComplete()) verify();
    };
    input.onblur = e => { if (!e.relatedTarget?.closest('#otpBoxes') && !pendingActions.size && inputs.some(i => i.value) && !inputs.every(i => i.value) && !otpErrorKey) { otpErrorKey = 'incomplete'; refreshOtpControls(); } };
  });
  $('resendLink').onclick = () => {
    if ($('resendLink').disabled || !activeChallenge) return;
    dismissTechnicalToast();
    const scenario = $('otpResendScenario').value, c = activeChallenge;
    $('otpResendScenario').value = 'success'; resendErrorKey = null; $('otpResendStatus').hidden = true;
    withBusy($('resendLink'), () => {
      c.resends = c.resends.filter(time => Date.now() - time < 5 * 60 * 1000);
      if (!navigator.onLine || scenario === 'resendFailed') resendErrorKey = 'resendFailed';
      else if (scenario === 'resendLimit' || c.resends.length >= 3) {
        c.resendBlockedUntil = Math.max(Date.now() + 60000, (c.resends[0] || Date.now()) + (c.resends.length >= 3 ? 5 * 60 * 1000 : 60000));
        resendErrorKey = 'resendLimit';
      } else {
        c.resends.push(Date.now()); c.expiresAt = Date.now() + 5 * 60 * 1000; c.resendReadyAt = Date.now() + 30000;
        inputs.forEach(i => i.value = '');
        otpErrorKey = Date.now() < c.verifyBlockedUntil ? 'verifyLimit' : null;
        $('otpResendStatus').textContent = L().toast_resent; $('otpResendStatus').hidden = false;
        toast(L().toast_resent);
      }
      if (TECHNICAL_ERRORS.has(resendErrorKey)) {
        toast(otpMessage(resendErrorKey), 'error', () => $('resendLink').click());
        resendErrorKey = null;
      }
      refreshOtpControls(); // re-enables the boxes, so it must run before focusing
      focusEntry();
    });
    refreshOtpControls();
  };
  $('otpSkipCountdown').onclick = () => { if (activeChallenge && !pendingActions.size) { activeChallenge.resendReadyAt = 0; refreshOtpControls(); } };
  const TOAST_DURATION = 5000;
  let toastProgressAnimation;
  function positionToast() {
    let offset = 0;
    if (window.matchMedia('(max-width: 720px)').matches) {
      const viewport = window.visualViewport;
      if (viewport) offset = Math.max(0, innerHeight - viewport.height - viewport.offsetTop);
      // Bottom bars can opt in with data-toast-obstruction or data-bottom-nav.
      document.querySelectorAll('#sticky-bottom-navbar, [data-bottom-nav], [data-toast-obstruction], .bottom-nav, .bottom-navigation, nav').forEach(bar => {
        const style = getComputedStyle(bar), rect = bar.getBoundingClientRect();
        if (['fixed', 'sticky'].includes(style.position) && style.bottom !== 'auto' &&
            style.visibility !== 'hidden' && Number(style.opacity) > 0 &&
            rect.width > 0 && rect.height > 0 && rect.top >= innerHeight * .65 && rect.top < innerHeight) {
          offset = Math.max(offset, innerHeight - rect.top);
        }
      });
    }
    const el = $('toast'), value = `${Math.ceil(offset)}px`;
    if (el.style.getPropertyValue('--toast-bottom-offset') !== value) el.style.setProperty('--toast-bottom-offset', value);
    const safeBottom = offset ? '0px' : 'env(safe-area-inset-bottom, 0px)';
    if (el.style.getPropertyValue('--toast-safe-bottom') !== safeBottom) el.style.setProperty('--toast-safe-bottom', safeBottom);
  }
  let toastPositionFrame;
  function queueToastPosition() {
    if (!$('toast').classList.contains('show') || toastPositionFrame) return;
    toastPositionFrame = requestAnimationFrame(() => { toastPositionFrame = null; positionToast(); });
  }
  window.addEventListener('resize', queueToastPosition);
  window.addEventListener('scroll', queueToastPosition, { passive: true });
  window.visualViewport?.addEventListener('resize', queueToastPosition);
  window.visualViewport?.addEventListener('scroll', queueToastPosition);
  new MutationObserver(records => {
    if (records.some(record => !$('toast').contains(record.target))) queueToastPosition();
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style', 'hidden'] });
  function dismissToast() {
    clearTimeout(toastTimer);
    toastProgressAnimation?.cancel();
    $('toast').classList.remove('show');
    toastRetryAction = null;
    toastRetrying = false;
    $('toastRetry').disabled = false;
    $('toastRetry').classList.remove('btn-loading');
    $('toastRetry').setAttribute('aria-busy', 'false');
  }
  function dismissTechnicalToast() {
    if ($('toast').dataset.type === 'error' && !toastRetrying) dismissToast();
  }
  function toast(message, type = 'success', retry = null) {
    dismissToast();
    $('toast').dataset.type = type;
    $('toast').setAttribute('role', type === 'error' ? 'alert' : 'status');
    $('toast').setAttribute('aria-live', type === 'error' ? 'assertive' : 'polite');
    positionToast();
    $('toastMsg').textContent = message;
    toastRetryAction = retry;
    $('toastRetry').hidden = !retry;
    $('toastRetry').textContent = brandMeta[state.brand].kn ? 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ' : 'Retry';
    $('toastClose').setAttribute('aria-label', brandMeta[state.brand].kn ? 'ಸೂಚನೆ ಮುಚ್ಚಿ' : 'Close notification');
    $('toast').classList.add('show');
    if (type === 'error') return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    $('toastProgress').style.transform = reducedMotion ? 'scaleX(1)' : 'scaleX(0)';
    if (!reducedMotion) toastProgressAnimation = $('toastProgress').animate(
      [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
      { duration: TOAST_DURATION, easing: 'linear', fill: 'forwards' }
    );
    toastTimer = setTimeout(dismissToast, TOAST_DURATION);
  }
  $('toastClose').onclick = dismissToast;
  $('toastRetry').onclick = () => {
    if (!toastRetryAction || toastRetrying) return;
    const retry = toastRetryAction;
    toastRetrying = true;
    $('toastRetry').disabled = true;
    $('toastRetry').classList.add('btn-loading');
    $('toastRetry').setAttribute('aria-busy', 'true');
    retry();
    if (toastRetrying && !pendingActions.size) dismissToast();
  };
  function success() { state.signedIn = true; hideDialogs(true); render(); toast(L().toast_login); }
  function verify() {
    if (!activeChallenge || pendingActions.has($('verifyOtp')) || pendingActions.has($('resendLink'))) return;
    dismissTechnicalToast();
    if (Date.now() < activeChallenge.verifyBlockedUntil) { otpErrorKey = 'verifyLimit'; refreshOtpControls(); return; }
    if (Date.now() >= activeChallenge.expiresAt) { otpErrorKey = 'expired'; refreshOtpControls(); return; }
    if (!codeComplete()) {
      otpErrorKey = 'incomplete'; refreshOtpControls();
      focusEntry();
      updateLoginViewport(true);
      return;
    }
    const scenario = $('otpVerifyScenario').value, code = inputs.map(i => i.value).join(''), c = activeChallenge;
    $('otpVerifyScenario').value = 'normal'; otpErrorKey = null; $('otpResendStatus').hidden = true;
    withBusy($('verifyOtp'), () => {
      if (!navigator.onLine || scenario === 'network') otpErrorKey = 'network';
      else if (['timeout', 'service'].includes(scenario)) otpErrorKey = scenario;
      else if (scenario === 'expired' || Date.now() >= c.expiresAt) { c.expiresAt = Date.now(); otpErrorKey = 'expired'; }
      else if (scenario === 'verifyLimit') { c.verifyBlockedUntil = Date.now() + 30000; otpErrorKey = 'verifyLimit'; }
      else if (scenario === 'incorrect' || code !== '123456') {
        c.attempts++;
        if (c.attempts >= 3) { c.verifyBlockedUntil = Date.now() + 30000; otpErrorKey = 'verifyLimit'; }
        else otpErrorKey = 'incorrect';
      } else { c.attempts = 0; success(); }
      const technicalFailure = TECHNICAL_ERRORS.has(otpErrorKey);
      if (technicalFailure) {
        toast(otpMessage(otpErrorKey), 'error', verify);
        otpErrorKey = null;
      }
      // Keep a rejected code visible; the next Backspace clears all six digits (see clearCode).
      codeRejected = ['incorrect', 'verifyLimit'].includes(otpErrorKey);
      refreshOtpControls();
      if (otpErrorKey || technicalFailure) focusEntry();
      updateLoginViewport(true);
    }, scenario === 'timeout' ? 10000 : 900);
    refreshOtpControls();
  }
  $('verifyOtp').onclick = verify;
  $('googleBtn').onclick = success;
  $('googlePrimaryBtn').onclick = success;
  function prefillDemo() {
    otpSessions.clear(); activeChallenge = null; otpErrorKey = null; resendErrorKey = null;
    $('otpVerifyScenario').value = 'normal'; $('otpResendScenario').value = 'success';
    requestBlockedUntil = 0; clearInterval(requestCooldown);
    $('requestScenario').value = 'success';
    entryFields.forEach(field => { $(field.input).value = ''; resetField(field); });
    refreshEntryButtons();
  } // valid Indian mobile numbers and any 6-digit OTP are accepted
  $('resetBtn').onclick = () => { state.article = 0; state.signedIn = false; state.dismissed = false; hideDialogs(); setMethod('mobile'); prefillDemo(); document.querySelectorAll('.js-consent').forEach(c => c.checked = true); dismissToast(); window.scrollTo({ top: 0 }); armReveal(); render(); };
  // Prototype shortcut: jump straight to the locked inline login wall.
  $('wallJumpBtn').onclick = () => { state.signedIn = false; state.dismissed = false; state.article = FREE_LIMIT; state.revealed = true; hideDialogs(); render(); $('articleWall').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  document.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('a[role="button"]')) { e.preventDefault(); e.target.click(); return; }
    const dialog = document.querySelector('.overlay.show');
    if (!dialog) return;
    if (e.key === 'Escape' && dialog.id === 'loginOverlay') closeLogin();
    if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); if (!$('stepOtp').classList.contains('grid-hidden')) $('verifyOtp').click(); else $(state.method === 'mobile' ? 'sendOtp' : 'emailContinue').click(); }
    if (e.key === 'Tab') {
      const focusable = [...dialog.querySelectorAll('button, input, a[href], [tabindex="0"]')].filter(el => !el.disabled && el.getClientRects().length);
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  // Counter appears on first scroll (engaged reader), with a time fallback for non-scrollers.
  function revealCounter() { if (state.revealed) return; state.revealed = true; window.removeEventListener('scroll', onScroll); render(); }
  function onScroll() { if (window.scrollY > 420) revealCounter(); }
  function armReveal() { state.revealed = false; window.removeEventListener('scroll', onScroll); window.addEventListener('scroll', onScroll, { passive: true }); }
  // Automatically crossfade the desktop images every six seconds.
  const wallCarousel = $('wallCarousel');
  const wallSlides = [...wallCarousel.querySelectorAll('.wall-slide')];
  const carouselMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let wallSlideIndex = 0;
  let wallCarouselLastChange = Date.now();
  setInterval(() => {
    const rect = wallCarousel.getBoundingClientRect();
    if (document.hidden || carouselMotion.matches || rect.width === 0 || rect.bottom <= 0 || rect.top >= innerHeight) {
      wallCarouselLastChange = Date.now();
      return;
    }
    if (Date.now() - wallCarouselLastChange >= 6000) {
      wallSlideIndex = (wallSlideIndex + 1) % wallSlides.length;
      wallSlides.forEach((slide, i) => slide.classList.toggle('is-active', i === wallSlideIndex));
      wallCarouselLastChange = Date.now();
    }
  }, 1000);
  prefillDemo();
  armReveal();
  render();
})();
