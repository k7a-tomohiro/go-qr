# Go QR Code Generator

A browser-based QR code generator with the Go logo, the Go gopher and the Go brand colors.

**<https://k7a-tomohiro.github.io/go-qr/>**

## Features

- **Go branding built in.** The Go logo in 7 brand colors, the gopher in 20 expressions, and Go brand color palettes.
- **18 presets.** Ready-made designs in Go colors, applied with one click.
- **Full design control.**
  - 8 dot shapes (square, rounded, dots, tiles, diamonds, rows, columns, blobs).
  - Finder patterns in square, rounded, circle and leaf shapes.
  - Solid, gradient or random palette colors.
  - Background color, rounded corners and transparency.
- **Your own logo.** Upload PNG / JPEG / SVG / WebP / GIF, and adjust its size, padding and backing plate.
- **Scan-safe.** Warnings for low contrast, inverted colors, oversized logos, logos covering the corner patterns, and breaks of the Go logo guidelines.
- **"Scan me" frames.** 11 frame styles (bands, tag, speech bubble, arrow, phone, ticket, …) with your own text, colors, font and a scan icon. Added only when you choose one.
- **Export.** PNG / JPEG / WebP / SVG at any size up to 8192 px, or copy to the clipboard.
- **19 languages,** including right-to-left Arabic. The browser language is chosen automatically; switch from the menu or with `?lang=<code>`.
- **Private and simple.** Runs entirely in the browser, with no server and no build step. Content and images never leave your device. Settings are saved automatically and can be exported / imported as JSON.

---

## <https://k7a-tomohiro.github.io/go-qr/>

![screencapture.png](./screencapture.png)

---

## Usage

Open `index.html` in a browser, from the file system or any static host.

## Maintenance

Run `node tools/check.js` (Node.js 18+) after changing texts, languages, presets or gopher expressions. The guides are in [docs/](docs/), starting with [Project structure](docs/project-structure.md).

## Credits

- QR encoding: [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) by Kazuhiko Arase (MIT).
- The Go logo is copyright The Go Authors; Go and the Go logo are trademarks of Google LLC (<https://go.dev/brand>). This tool is not affiliated with or endorsed by Google or the Go project.
- The Go gopher was designed by Renée French, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- "QR Code" is a registered trademark of DENSO WAVE INCORPORATED.
