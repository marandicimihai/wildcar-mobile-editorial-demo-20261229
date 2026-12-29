# WILD CAR DETAILING — independent design concept

Responsive Romanian hero and compact service strip for a mobile detailing business. This is an unofficial portfolio/pitch concept, not an authorized business website. No enquiries, bookings, analytics, tracking, third-party embeds, or personal information are collected. The primary action scrolls to the verified service categories. Instagram links open the verified public profile; no booking simulation is present.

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
- Detail: restrained rules and direct photo attribution; no additional decorative motif.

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

Playwright with system Chromium tested the actual root HTML entry point at widths 320, 390, 768 and 1440. Current checks cover overflow, image loading, service anchors, external link safety, credits/return links, keyboard skip link, noindex, absence of forms or simulated transactions, browser errors and broken resources. axe-core 4.10.3 found no WCAG A/AA or best-practice violations at those sizes. Original `desktop.png` / `mobile.png` are retained as the initial design record; current before/after captures are delivered separately. See `POLISH.md` and `VALIDATION.md`.

## Deployment status

The authorized Vercel account/team was inspected and is on Hobby. Vercel explicitly limits Hobby to personal/non-commercial use (https://vercel.com/legal/terms); a client sales pitch does not clearly qualify, so nothing was deployed there and no plan was changed.

GitHub Pages hosts this non-transactional project showcase under its published limits (https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). The authorized new public repository is https://github.com/marandicimihai/wildcar-mobile-editorial-demo-20261229 . It was created separately after the integration could not create repositories. No existing repositories, domains, or production projects were changed.

Pages target: `main` branch, root directory. Public deployment verification is recorded in `VALIDATION.md`.
