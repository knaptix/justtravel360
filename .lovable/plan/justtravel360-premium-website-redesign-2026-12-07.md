# JUSTTRAVEL360 premium website redesign

## What will change
- Use the newly uploaded official logo as the only visual wordmark in the header and footer, clean its checkerboard background, and create a matching square favicon.
- Re-art direct all five existing pages with a clear, light visual system based on Ocean Blue, Expedition Gold, Terracotta, Charcoal, and neutral backgrounds; use Montserrat throughout.
- Rebuild the homepage around the existing travel photography: cinematic hero, destination stories, curated trips, planning steps, reasons to travel, travel stories, FAQs, and a WhatsApp-first booking path.
- Refresh navigation, mobile menu, and footer. Add the requested green WhatsApp button with quick booking answers on hover/focus and on tap for mobile.
- Add a newsletter signup that securely stores subscriptions. It will collect addresses only; it will not send newsletters automatically.
- Preserve the existing routes, destination filters, contact number, and ₹4,999 inquiry-only booking behavior. Reuse existing photography rather than generating new images.

## Content boundaries
- Do not invent testimonials, social profiles, customer counts, trip policies, or travel claims. Use authentic traveler quotes and official social links only if supplied; keep an editorial travel-stories section without fabricated reviews otherwise.

## Technical approach
- Keep shared page and chrome code in the existing JUSTTRAVEL360 modules and brand values in the existing library.
- Store newsletter signups in Lovable Cloud with public insert-only access and no public read/update/delete access. Cloud activation is required before this feature can save subscriptions.
- Use existing shadcn controls, semantic palette tokens, reduced-motion support, and route-specific metadata. Add focused tests for subscription validation and preserve current business-rule tests.
- Verify the live experience on desktop and narrow mobile widths, including the logo, WhatsApp panel, navigation, signup result, and no horizontal overflow.
