# Travel motion and free assistant

## Scope
- Keep the current five-page design, logo, palette, typography, routes, forms, and WhatsApp booking handoff intact.
- Add light, viewport-triggered reveals, image-mask transitions, restrained route-line motion, and reduced-motion-safe scrolling effects across the site.
- Replace the floating WhatsApp FAQ popover with a compact travel assistant that answers only from verified local site facts and hands unknown questions to WhatsApp.
- Let visitors keep destination, dates, departure city, and traveler-count preferences in the local conversation; do not transmit or store them outside the browser unless they choose WhatsApp.

## Implementation
- Use native CSS and Intersection Observer; no new dependencies or external animation services.
- Put deterministic FAQ/keyword matching and preference parsing in a pure client-safe helper with focused tests.
- Build the accessible chat window and original inline-SVG travel mark as a shared React component; keep WhatsApp links and existing header/footer actions.
- Add a small shared motion observer in the root so all five routes receive viewport reveals and selected-photo parallax without changing approved section layouts.

## Verification
- Run focused assistant, booking, and route tests.
- Verify the live preview on all five pages, desktop and narrow mobile, including quick replies, text entry, fallback, clear, WhatsApp handoff, reduced motion, and no horizontal overflow.
- Confirm the preview build is healthy and inspect page/console state before reporting completion.
