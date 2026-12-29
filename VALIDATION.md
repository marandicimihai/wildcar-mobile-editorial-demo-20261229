# Validation

Tested actual `http://127.0.0.1:3000/` entry point using Playwright and system Chromium. Server bound to 0.0.0.0; direct non-loopback `http://172.26.91.222:3000/` returned expected HTML with curl bypassing the environment HTTP proxy.

- 1440×1040, 390×844, 320×700 and 768×1024: all passed, no horizontal overflow, hero image loaded, one h1, no JavaScript errors.
- Both demo CTAs open native dialog; Escape, close control, return button and outside click close it. Keyboard focus stays in modal and returns to launching control.
- Service link scrolls to service strip. Wordmark returns to top.
- Credits and photo attribution links open the local sources page; its return link returns to root.
- Instagram href is the verified supplied public profile. Public page was loaded separately during research; link uses noopener/noreferrer and announces new tab to assistive technology.
- Desktop and mobile full-page screenshots visually reviewed; unavailable font arrow glyph replaced with inline SVG.
- Responsive images, font files, JavaScript and CSS are local; no tracking code, forms or external runtime requests.
- Reduced motion disables smooth scrolling and transitions. Semantic landmarks, skip link, descriptive image alt, visible focus outlines, dialog label/description. No external accessibility audit package installed; no screen-reader test performed.

Public deployment not verified: new repository creation was denied by GitHub's integration permissions. Vercel Hobby was not used because commercial use is excluded. The Cloud preview URL returns authentication (401) to an unauthenticated request; it is owner-only, not a client-shareable deployment. Restart-on-wake helper failed because its state directory under /home/agent/.local is read-only. Current foreground HTTP server works, but may require manual restart after Cloud wake.
