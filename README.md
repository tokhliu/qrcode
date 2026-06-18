# QR Studio — Free QR Code Generator

A fast, private, client-side QR code generator inspired by myqrcode.com/generator.
Create customized QR codes for URLs, text, email, phone, SMS, WiFi, and contact cards —
**everything runs in your browser, nothing is uploaded.**

## Features

- **7 content types**: URL, Text, Email, Phone, SMS, WiFi, vCard contact
- **Live preview** that updates as you type
- **Customization**: foreground/background colors (incl. transparent), dot styles,
  corner/eye styles, error-correction level, and a center logo overlay
- **Scannability safeguards**: low-contrast warning, and automatic error-correction
  boost to level **H** when a logo is added
- **Export** to PNG, SVG, and JPG at selectable sizes (256–4096 px)
- 100% client-side — no backend, no account, no tracking

## Tech stack

- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) for dev/build
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [qr-code-styling](https://github.com/kozakdenys/qr-code-styling) for styled QR rendering
- [Zustand](https://github.com/pmndrs/zustand) for state
- [Vitest](https://vitest.dev/) for tests

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
```

## Scripts

| Command           | Description                                  |
| ----------------- | -------------------------------------------- |
| `npm run dev`     | Start the Vite dev server with HMR           |
| `npm run build`   | Type-check and build to `dist/`              |
| `npm run preview` | Preview the production build locally         |
| `npm test`        | Run the unit test suite (Vitest)             |
| `npm run lint`    | Lint with ESLint                             |

## Deployment

The app builds to fully static assets in `dist/`. The Vite `base` is set to `./`
(relative paths), so the build works from any subpath. Deploy `dist/` to any static host:

- **Netlify / Vercel**: build command `npm run build`, publish directory `dist`
- **GitHub Pages**: push the contents of `dist/` (relative paths already configured)
- **S3 / any static server**: upload `dist/`

## Project structure

```
src/
  encoders/      # Pure payload encoders per content type + registry (unit-tested)
  state/         # Zustand store and the QRStyle model
  lib/           # useQRCode hook, export, contrast check, debounce, options builder
  components/    # ContentTypeTabs, ContentForm, StylePanel, PreviewPanel
  App.tsx        # Two-column responsive layout
```

## Privacy

All QR generation and export happen locally in the browser using the canvas/SVG APIs.
Your input is never sent to a server.
