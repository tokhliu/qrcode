## Context

Greenfield project. We are building a client-side QR code generator web app modeled on myqrcode.com/generator: a two-column layout where the user picks a content type, fills type-specific fields, customizes appearance, sees a live preview, and downloads PNG/SVG/JPG. Decided constraints from the proposal: **React + Vite, pure frontend, no backend, no account, no analytics on user input**. All generation runs in the browser so user data never leaves the device. The three capabilities — `qr-content-input`, `qr-styling`, `qr-preview-export` — map to three concerns: payload encoding, appearance config, and render/export.

## Goals / Non-Goals

**Goals:**
- Real-time, in-browser QR generation with no server round-trip.
- Multiple content types with correct payload encoding (URL, Text, Email, Phone, SMS, WiFi, vCard).
- Rich styling (colors, dot/eye styles, corner radius, error correction, center logo) with scannability safeguards.
- Export to PNG, SVG, JPG at selectable sizes.
- Responsive, myqrcode.com-style UI; deployable as static assets.

**Non-Goals:**
- Dynamic QR codes (editable destination after print), tracking, scan analytics.
- User accounts, saving/history, server storage.
- Bulk/batch generation and API access (future).
- Native mobile apps.

## Decisions

### Decision: React + Vite + TypeScript + Tailwind CSS
Vite gives fast dev/build for a static SPA; TypeScript enforces payload/encoder correctness; Tailwind matches the clean card-based SaaS aesthetic quickly. **Alternatives:** Next.js (rejected — no SSR/backend need, adds complexity); plain HTML/JS (rejected — weaker maintainability for the multi-type form + styling state).

### Decision: `qr-code-styling` as the rendering library
`qr-code-styling` natively supports styled dots, eye/corner styles, gradients, center logo/image overlay, and exports to both canvas (PNG/JPG) and SVG from a single config — directly covering `qr-styling` and `qr-preview-export`. **Alternatives:** `qrcode` (simple, but no styled dots/eyes or logo without custom canvas work); `qrcode.react` (React-friendly but limited styling). We may wrap it in a thin React hook since it is imperative (mutates a DOM node).

### Decision: Encoders as pure functions, separated from UI
Each content type has a pure `encode(fields) -> { payload: string, errors: FieldErrors }` function under `src/encoders/`. This isolates the spec-tested logic (mailto/tel/WIFI/vCard formats, URL scheme prepend, escaping) from rendering and makes each scenario a unit test. A registry maps content type → form schema + encoder.

### Decision: Single QR config state object
A central state (React context or a small store like Zustand) holds `{ contentType, fields, style }`. The preview subscribes and re-renders on change; export reads the same config. Debounce text input (~150–250ms) feeding the renderer to keep typing smooth. **Alternative:** prop-drilling (rejected — too many controls).

### Decision: Export pipeline
PNG/JPG via the library's canvas `getRawData('png'|'jpeg')` at the chosen pixel size; SVG via `getRawData('svg')`. JPG forces an opaque background (fill before draw) since JPG has no alpha. Trigger downloads with a Blob + object URL anchor.

### Decision: Scannability safeguards
Compute WCAG-style contrast ratio between fg/bg and warn below a threshold. When a logo is present, force error-correction level to at least `H` and cap logo coverage (e.g., ~25–30% via `imageOptions.imageSize`/margin). These are non-blocking warnings.

## Risks / Trade-offs

- **`qr-code-styling` is imperative / DOM-mutating, awkward in React** → wrap in a `useQRCode` hook that creates the instance once in a ref and calls `update()` on config change; render into a container `div`.
- **SVG export of styled dots may differ subtly from canvas** → verify SVG output across dot/eye styles during QA; document any unsupported style combos.
- **Oversized or low-contrast logo/colors break scanning** → enforce min error correction + contrast/coverage warnings; provide a sane default style that always scans.
- **Bundle size from the styling library** → acceptable for a static app; lazy-load logo handling if needed.
- **No backend means no shareable/dynamic links** → explicitly a non-goal for MVP; revisit if requirements change.

## Open Questions

- Confirm `qr-code-styling` covers all desired dot/eye styles; if gaps appear, fall back to `qrcode` + custom canvas for those styles.
- Localization: ship English-only or include 繁體中文 in MVP? (Default: English-first, structure strings for easy i18n.)
- Exact export size presets (e.g., 512 / 1024 / 2048 px) and whether to expose a custom numeric input.
