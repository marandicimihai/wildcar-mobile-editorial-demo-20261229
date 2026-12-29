# Wild Car layout alternatives

- `/variants/`: comparison index, actual browser screenshot previews.
- `/variants/a/`: **Fișă de servicii**, full-width typographic masthead followed by panoramic work image and service navigation.
- `/variants/b/`: **Atelier mobil**, image-first hero followed by a horizontal content dock.

Both alternatives use independent styles within `variants/`, reference the existing licensed image/font files read-only, and include same-page service, mobile-service and contact navigation. Footer links return to this index or the original homepage. No JavaScript is needed by the pages. No forms, tracking, bookings, transactions or new business claims were added.

The later user clarification authorized minimal label cleanup on the original homepage: remove hero design labels and duplicate image captions, retain a single unofficial portfolio disclosure and photographic credit in the footer, remove public typography-guide material from the credits page. The original stylesheet, photo/font assets, core hero layout and responsive grid are unchanged.

Reference research, exact URLs, composition principles, verified business facts, photo license and Damir Sokolovsky/Unslop credit: [SOURCES.md](SOURCES.md).

## Verification

`check.cjs` uses Playwright, system Chromium and axe-core 4.10.3. Supply `WILDCAR_AXE_PATH` for axe.min.js and optionally `WILDCAR_EVIDENCE_DIR`. Serve the repository root with a static HTTP server. Example:

```sh
WILDCAR_BASE=http://127.0.0.1:3002/ node variants/check.cjs
```

For deployed verification set `WILDCAR_BASE` to the GitHub Pages repository URL and `WILDCAR_MODE=live` so thumbnail source files are not rewritten. The test covers original/A/B at 1440, 390, 320 and 768px, index at desktop/mobile, resource/image loading, noindex, absence of transaction controls or hero design annotations, every hash target, service and contact navigation, cross-page comparison navigation, and axe WCAG A/AA/best-practice rules. Final captures and results are delivered separately. Manual screen-reader and Safari testing are not included.
