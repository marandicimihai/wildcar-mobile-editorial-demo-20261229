# WILD CAR DETAILING — independent design concept

Responsive Romanian hero and compact service strip for a mobile detailing business. This is an unofficial portfolio/pitch concept, not an authorized business website. No enquiries, bookings, analytics, tracking, third-party embeds, or personal information are collected. The booking controls open a clearly labeled demonstration dialog.

## Run

No build tool or dependencies are needed. From this directory:

```sh
python3 -m http.server 3000 --bind 0.0.0.0
```

Open the root URL. All assets use relative paths, so this also works under a GitHub Pages repository path. `credits.html` documents sources and image licensing. `.nojekyll` supports static Pages hosting.

## Direction

- Product: mobile car detailing that comes to the customer.
- Character: practical, warm, editorial.
- World: upholstery, handwork, warm fabric and charcoal tools.
- Moment: one large real photograph of a car seat being extraction-cleaned.
- Signature: a quiet route line ending in a destination point.

Warm ivory and charcoal are proposed presentation colors, not a claim about the business's existing brand. A plain typographic wordmark avoids inventing a logo. The asymmetric desktop split becomes a readable vertical composition on mobile; a compact service strip completes the page without adding unverified sections.

Design guidance adapted from **unslop by Damir Sokolovsky (@heydamir)**, licensed CC BY 4.0: https://github.com/heydamir/unslop/tree/main/skills/unslop . Relevant reference notes are retained in `research/` with their original credit. Original composition and implementation built for this concept. User's real-photography requirement overrides the guidance's image-generation suggestions.

## Business research — 29 December 2026

Verified from the publicly accessible Instagram bio and rendered public page at https://www.instagram.com/wildcar_detailing.md/ (no login or account created):

> WILD CAR DETAILING; Servicii detailing mobil; Tu stai acasă — noi venim la tine; Interior • Exterior • Protecție; Programează-te în DM

The supplied listing https://999.md/ro/104585477 returned “Anunțul nu a fost găsit” in the rendered page. No public phone number, pricing, exact service methods, staff, certifications, testimonials, or results were independently verified or added. No existing official website was identified by exact-name/profile public searches. Chișinău/Moldova is client-brief information; exact coverage is unverified. Instagram confirms the mobile proposition and three broad categories, not detailed packages. Public-page research notes are in `research/PUBLIC-SOURCES.md`. Profile photos/posts were not republished.

## Photography and fonts

Hero: **A Person Deep Cleaning a Car Seat**, Khunkorn Laowisit, Pexels photo 5233285.

- Source: https://www.pexels.com/photo/a-person-deep-cleaning-a-car-seat-5233285/
- Original asset: https://images.pexels.com/photos/5233285/pexels-photo-5233285.jpeg
- License: https://www.pexels.com/license/ — free website use and modification permitted. No endorsement implied.
- Local variants: `assets/interior-cleaning.jpg` (1600px), `assets/interior-cleaning-900.jpg` (900px). Resized and responsively cropped; no generated visual, social image, or fabricated client result.
- The visible caption and credits explicitly label it illustrative stock photography, not the business's work or staff.

Instrument Sans and Newsreader are self-hosted under SIL Open Font License 1.1. License texts are in `assets/`. No runtime font service or remote image dependencies.

## Validation

Playwright with system Chromium tested the actual root HTML entry point at widths 320, 390, 768 and 1440. Checks: no horizontal overflow; loaded image; one h1; primary and header CTA opening the dialog; Escape, close, return and backdrop dismissal; service anchors; top link; photo-credits link; credits return link; keyboard focus containment/return; no JavaScript errors. Screenshots: `desktop.png` and `mobile.png`. Additional accessibility/network checks are documented in `VALIDATION.md`.

## Deployment status

The authorized Vercel account/team was inspected and is on Hobby. Vercel explicitly limits Hobby to personal/non-commercial use (https://vercel.com/legal/terms); a client sales pitch does not clearly qualify, so nothing was deployed there and no plan was changed.

GitHub Pages is suitable for this non-transactional project showcase under its published limits (https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). The connected GitHub CLI authenticated as `marandicimihai`, but creation of the uniquely named NEW repository `wildcar-mobile-editorial-demo-20261229` failed with `GraphQL: Resource not accessible by integration (createRepository)`. Read-only lookup subsequently confirmed no such repository exists. No source repository or public deployment was created. Await an empty new repository and connector write/Pages access. Existing repositories, domains and production projects were not touched.

To finish once access is available: push these committed files to the new repository's `main`, enable Pages for `main` root, and test the returned live URL at desktop and mobile sizes. Do not treat the Cloud owner-only preview as a public client URL.
