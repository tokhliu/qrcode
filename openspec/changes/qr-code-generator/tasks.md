## 1. Project Setup

- [x] 1.1 Scaffold React + Vite + TypeScript app at the repo root
- [x] 1.2 Install and configure Tailwind CSS (config, base styles, fonts)
- [x] 1.3 Add `qr-code-styling` dependency
- [x] 1.4 Add testing setup (Vitest) and a sample passing test
- [x] 1.5 Set up project structure: `src/encoders/`, `src/components/`, `src/state/`, `src/lib/`
- [x] 1.6 Configure build for static deploy and verify `npm run build` succeeds

## 2. Content Encoders (qr-content-input)

- [x] 2.1 Define `ContentType` enum and per-type field schemas + registry
- [x] 2.2 Implement URL encoder (prepend `https://` when scheme omitted)
- [x] 2.3 Implement Text encoder (passthrough)
- [x] 2.4 Implement Email encoder (`mailto:` with URL-encoded subject/body)
- [x] 2.5 Implement Phone (`tel:`) and SMS (`sms:`/`SMSTO:` with body) encoders
- [x] 2.6 Implement WiFi encoder (`WIFI:T:...;S:...;P:...;H:...;;` with escaping, nopass case)
- [x] 2.7 Implement vCard encoder (FN/TEL/EMAIL/ORG/URL)
- [x] 2.8 Add per-type field validation (empty required, malformed email) returning non-blocking errors
- [x] 2.9 Write unit tests covering every encoder scenario in the spec

## 3. Styling Config (qr-styling)

- [x] 3.1 Define `QRStyle` model (fg/bg color, transparent bg, dot style, eye style, corner radius, error-correction level, logo)
- [x] 3.2 Build color pickers for foreground and background (incl. transparent option)
- [x] 3.3 Build dot-style and eye-style selectors
- [x] 3.4 Build error-correction level selector with sensible default
- [x] 3.5 Implement logo upload, center overlay sizing, and removal
- [x] 3.6 Force error correction ≥ H when a logo is present
- [x] 3.7 Implement contrast-ratio check and low-contrast / oversized-logo scannability warnings

## 4. State & Preview (qr-preview-export)

- [x] 4.1 Create central QR config state (`{ contentType, fields, style }`) via context or Zustand
- [x] 4.2 Implement `useQRCode` hook wrapping `qr-code-styling` (ref instance + `update()` on change)
- [x] 4.3 Render live preview that updates on content/style change, with debounced text input
- [x] 4.4 Show neutral placeholder when content is empty/invalid

## 5. Export (qr-preview-export)

- [x] 5.1 Implement PNG export at selected size via canvas raw data + Blob download
- [x] 5.2 Implement SVG export
- [x] 5.3 Implement JPG export with forced opaque background
- [x] 5.4 Implement export size selection (presets and/or numeric input)
- [x] 5.5 Verify all generation/export works offline (no network request with user content)

## 6. Layout & UX

- [x] 6.1 Build two-column responsive layout (left: type tabs + content form + style controls; right: sticky preview + download)
- [x] 6.2 Build content-type tab/selector switching forms (default URL)
- [x] 6.3 Apply myqrcode.com-style visual design (card layout, spacing, clean SaaS look)
- [x] 6.4 Add header/footer and basic responsive behavior for mobile

## 7. Verification & Polish

- [ ] 7.1 Manually scan generated codes (each content type + a styled/logo variant) on a real device — _requires a physical device; left for the user to verify_
- [x] 7.2 Run full test suite and lint; fix issues
- [x] 7.3 Cross-check each spec scenario is satisfied
- [x] 7.4 Write README with run/build/deploy instructions
- [x] 7.5 Produce production build and confirm static deploy works
