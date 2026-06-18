## Why

Users frequently need to generate QR codes for URLs, contact cards, WiFi credentials, and other content, but most online tools either lock customization behind paywalls, inject tracking redirects, or require sign-up. We want a fast, free, privacy-respecting QR code generator (in the spirit of myqrcode.com/generator) that runs entirely in the browser — no data leaves the device — and produces print-ready, customizable codes.

## What Changes

- Introduce a new client-side single-page web app (React + Vite) for generating QR codes.
- Support multiple **content types**: URL, plain text, Email, Phone, SMS, WiFi, and vCard contact.
- Provide **appearance customization**: foreground/background color, dot/eye styling, corner radius, error-correction level, and an optional center logo overlay.
- Render a **live preview** that updates in real time as the user edits content or styling.
- Allow **download** of the generated code in PNG, SVG, and JPG, with selectable resolution/size.
- Ship a myqrcode.com-style two-column responsive layout (left: content + style controls, right: sticky live preview + download).
- All generation happens locally in the browser; no backend, no account, no analytics on user input.

## Capabilities

### New Capabilities
- `qr-content-input`: Structured input forms per content type (URL, text, email, phone, SMS, WiFi, vCard) that encode user data into the correct QR payload string.
- `qr-styling`: Customization of QR appearance — colors, dot/eye style, corner radius, error-correction level, and center logo overlay — with validation that preserves scannability.
- `qr-preview-export`: Real-time preview rendering and export of the QR code to PNG, SVG, and JPG at user-selected sizes.

### Modified Capabilities
<!-- None — greenfield project with no existing specs. -->

## Impact

- New project scaffolding: React + Vite + TypeScript, Tailwind CSS for styling.
- New dependency: a QR rendering library (e.g., `qr-code-styling` or `qrcode` + custom canvas/SVG rendering) to support styled dots, eyes, and logo overlays.
- No backend, database, or auth. Deployable as static assets to any static host (Netlify, Vercel, GitHub Pages, S3).
- Affected systems: none existing — this is a greenfield codebase.
