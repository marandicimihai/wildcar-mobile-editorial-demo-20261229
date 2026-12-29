# Validation

The original site was deployed successfully on GitHub Pages at https://marandicimihai.github.io/wildcar-mobile-editorial-demo-20261229/ .

## Scoped polish pass

Playwright/system Chromium checks through the actual root HTML entry point at 1440×1040, 390×844, 320×700 and 768×1024:

- HTTP 200 entry; one h1; no horizontal overflow; hero image fully loaded.
- Primary action scrolls to the service strip. Wordmark returns to top.
- Instagram links use the verified profile, noopener/noreferrer and accessible new-tab text. They were checked as destinations; no message or booking was sent.
- Photo attribution and footer source link reach credits; return link works.
- Keyboard skip link works; visible focus styles remain. Noindex/nofollow is retained.
- No form, dialog, payment, enquiry collection or simulated booking controls.
- No JavaScript errors or HTTP error responses for page resources. The page now needs no JavaScript.
- axe-core 4.10.3 WCAG 2 A/AA, WCAG 2.1 AA and best-practice checks: zero violations at each viewport. This is an automated check, not a manual screen-reader certification.
- Desktop/mobile before and after screenshots are captured and visually compared. Same palette, type families, image, crop, split composition and responsive stacking.

The screenshot/test helper in `research/check.cjs` requires Playwright and system Chromium. Supply `WILDCAR_AXE_PATH` pointing to axe-core's axe.min.js and optionally `WILDCAR_EVIDENCE_DIR` and `WILDCAR_TEST_URL`. The final live verification result and screenshots are delivered with the task report.

Vercel and other repositories were not changed.
