# ScamCheck 🛡️

**Before you click, check the message.**

ScamCheck is a privacy-first web app that helps people recognize suspicious SMS, WhatsApp, and email messages in Indonesian and English. Paste a message and get a 0–100 risk score, highlighted red flags, a plain-language explanation, and safe next steps.

Built during **ForgeHacks December 2026** for the **AI + Cybersecurity** track.

## The problem

Scam messages succeed by creating urgency and borrowing trust: a fake bank warning, a parcel supposedly held by customs, a prize that expires today, or a job with guaranteed income. The victim is pushed to click, transfer money, install an app, or share an OTP before they have time to think.

Existing advice is often generic — "be careful with links" — and cloud AI checkers ask users to paste sensitive messages into a third-party service. That creates a privacy problem while trying to solve a security problem.

## Target users

- Families and older adults who receive prize, courier, and bank-impersonation messages
- Students and job seekers targeted by fake job and guaranteed-income offers
- Indonesian and English speakers who want a fast second opinion before clicking or paying
- Community educators who need a simple demo for digital-safety sessions

## What it does

- Analyzes Indonesian and English messages
- Produces a transparent 0–100 risk score
- Detects signals including:
  - OTP, PIN, password, or verification-code requests
  - Money-transfer and admin-fee requests
  - Prize, lottery, and giveaway hooks
  - Urgency and account-blocking threats
  - Bank, government, courier, and platform impersonation
  - Suspicious links and URL shorteners
  - Too-good-to-be-true and guaranteed-income offers
  - Requests for identity/account details
  - APK, attachment, and app-install pressure
  - Secrecy and "move to another chat" tactics
- Highlights the exact phrases that triggered each signal
- Explains why each signal is dangerous in plain language
- Gives safe next steps, including verifying through official channels
- Includes eight demo samples: scam, suspicious, and legitimate messages
- Copies a shareable verdict summary for family or community groups

## How the classifier works

ScamCheck uses a transparent, weighted, on-device risk classifier written in JavaScript. It is **not** an LLM and does not pretend to call one.

Each red-flag rule contributes evidence points. Especially dangerous combinations receive a bonus — for example:

- impersonation or a link combined with an OTP request
- a prize combined with an upfront payment
- urgency combined with a clickable link
- a trusted-name claim hidden behind a short link

The final score is capped at 100. Because every rule and point value is visible in the source, users and judges can inspect exactly why a message received its score. This explainability is intentional: security education works better when people learn the pattern, not merely receive a black-box label.

## Privacy

- No API key
- No backend
- No analytics
- No external dependencies
- No message leaves the browser
- Works offline after `index.html` is opened

## Run it

Open `index.html` in any modern browser. No build step or server is required.

Optional local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Run the tests

Requires Node.js:

```bash
node test-classifier.js
```

The test script extracts the classifier from `index.html` and verifies nine cases: five scam/suspicious messages must score high, three legitimate messages must score low, and an empty message must score zero.

Latest result:

```text
PASS  Prize + OTP scam: score=100
PASS  Fake courier fee: score=72
PASS  Bank impersonation: score=100
PASS  Guaranteed income: score=70
PASS  Legit appointment: score=0
PASS  Legit delivery update: score=0
PASS  Family message: score=0
PASS  Suspicious job offer: score=72
PASS  Empty message: score=0

9/9 tests passed
```

## Impact

ScamCheck turns a moment of panic into a pause. It teaches users to recognize pressure tactics, protects sensitive message content by keeping analysis on-device, and gives families a copyable verdict they can share before someone clicks or pays.

## Limitations and disclaimer

ScamCheck is an educational risk checker, not a guarantee. A low score does not prove a message is safe, and a high score does not prove a crime. Never share OTPs, PINs, or passwords. Verify through the official app, website, or phone number you already trust — not contact details inside the suspicious message.

## Future work

- More Indonesian regional-language patterns
- Sender-number and domain reputation checks with explicit user consent
- Screenshot OCR performed on-device
- Accessibility and large-text mode for older adults
- Community-maintained scam-pattern packs
