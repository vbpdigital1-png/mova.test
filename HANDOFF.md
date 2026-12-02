# HANDOFF

The full build plan is in `docs/mova-plan.pdf`, with a text export at `docs/mova-plan.txt`. Work follows the phases in section 9, one at a time, and stops at each acceptance check for Ben's sign-off.

## Status

Phase 1 is done. On Ben's request (2026-12-02), the storefront was rebuilt with a lookbook-retail layout (multi-panel hero, product rails, shop by colour, editorial splits) and four new colourways. This pulled most of Phases 2 and 3 forward. **Waiting for Ben's review.**

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (lint and type-check included)
```

### Session 2 (2026-12-02): layout redesign and new products

- **Layout inspiration:** setactive.co, which couldn't be fetched from the build environment, so the layout follows the general retail pattern rather than their page. Only structure was borrowed: mova's tokens, fonts and voice are unchanged.
- **Catalogue:** 5 colourways × (set, top, bottom) = 15 products, in `lib/commerce/mock.ts`:
  - red dot, chocolate stripe, burgundy plaid and noir dot are new.
  - butter & blush is the original set.
  - Sets have separate top and bottom sizes, priced below the two pieces combined.
- **Images** are in `public/images/products/<colourway>/`, cropped from Ben's collages (TODO-photo). The top, bottom and set shots are the flat-lays split and padded to 4:5. There are also neckline, waistband, detail, swatch and card crops.
- **Commerce:** `lib/commerce/{types,mock,index}.ts` provides a mock adapter behind `COMMERCE_PROVIDER`. `lib/format.ts` formats prices as `R849`.
- **Cart:** `lib/cart/cart-context.tsx` persists to localStorage. `CartDrawer` (Radix Dialog) includes a free-delivery progress bar, steppers, and a "complete the set" upsell. Checkout is disabled until Phase 4.
- **Header:** desktop nav (new colours, sets, tops, bottoms, shop all, about, bag). On mobile, the menu drawer includes shop by colour.
- **Home** sections, in order:
  1. Multi-panel hero
  2. New colours rail
  3. Shop by colour
  4. Plaid editorial
  5. Sets rail
  6. Dots editorial
  7. Shop by piece
  8. Details grid
  9. Brand line
- **Shop:** piece and colour filter chips through URL params (`?kind=`, `?colour=`, `?new=1`), with a sticky filter bar and a 2/3/4-column grid with hover image swap.
- **Product page:**
  - Desktop: stacked two-column gallery. Mobile: swipe gallery with dots.
  - Colour swatches link across colourways.
  - A "shop as" toggle switches between set, top only and bottom only.
  - Size pickers (two for sets), with an error message if you add to bag without choosing.
  - Accordions, and a sticky add-to-bag bar on mobile.
  - Rails for "complete the set" and "in other colours".
  - Product JSON-LD, and pages revalidate every 10 minutes.
- **Placeholder pages:** about, size guide, FAQ, contact, legal pages (shipping, returns, privacy, terms, refunds), and a 404.
- **Tested** with Playwright at 375px and 1440px: browse → error without sizes → add → drawer → quantity → upsell. No horizontal scroll and no console errors.
- **Free-delivery threshold** is set to R1 000 as a placeholder (TODO-confirm).

### Session 1 (2026-11-15): Phase 1 foundation

- Next.js 15, TypeScript, Tailwind v4.
- Brand tokens in `app/globals.css`. `site-container` and `rail-gutter` are `@utility` classes, so responsive variants work.
- Fraunces italic and Instrument Sans fonts.
- Button, Input, Badge, Wordmark, AnnouncementBar, Header and Footer components.
- The `/styleguide` page.

### Colour sampling

Colours were sampled from the reference photo as the median of flat regions, then adjusted.

| Token | Plan | Photo sample | Locked | Why |
|---|---|---|---|---|
| `--canvas` | #E6E0D6 | #DFD7CA | **#E2DACE** | Photo is shadowed; lifted slightly |
| `--paper` | #F2EEE8 | #EFEAE5 | **#F0EBE5** | |
| `--butter` | #F1E29C | #E9D7A6 | **#ECDBA5** | Photo is softer and less saturated than the plan; followed the photo |
| `--blush` | #EBC3C9 | #E3C6C4 | **#E6C6C5** | |
| `--rose` | #D4A9AF | #D1BAB3 (embroidery) | **#C9A3A5** | Decorative only (1.6:1 on canvas) |
| `--rose-deep` | (new) | n/a | **#9C6F74** | Added so focus rings reach 3:1 on canvas |
| `--ink` | #3B3431 | #383837 | **#3B3431** | |
| `--ink-soft` | #7A706A | n/a | **#635953** | Plan value was 4.35:1 on canvas (fails AA); darkened to 4.9:1 |
| `--line` | #D6CEC2 | #E0D9CC | **#D3CABD** | Darkened so hairlines stay visible on canvas |

## Next

- Ben reviews the redesign. Then Phase 4: create the Shopify store and products (15 products, matching the mock handles), write `lib/commerce/shopify.ts`, and redirect to checkout.
- Real photography: on-model shots, plus front, back and side for each piece.

## Decisions for Ben

0. **New product names and prices** are placeholders: dot trim bra, dot band short, stripe trim bra, stripe band short, rib scoop bra, plaid legging, dot cami bra and fold band short. Bras are R449, shorts R499, the legging R599, and sets R849–R949. Is the burgundy bottom a full-length legging? The photos crop it.

1. **Wordmark tone.** The embroidery rose (`--rose`) is too pale to read at header size, so the header uses `--rose-deep`. Large decorative uses keep `--rose`. Is that OK?
2. **Links.** The plan says links are rose, but rose text fails contrast. Links are ink text with a `--rose-deep` underline instead.
3. **Fonts.** Fraunces italic (soft) was chosen over Cormorant: it's closer to the rounded embroidery and reads better at small sizes. Easy to swap in `lib/fonts.ts`.
4. **Header labels.** The header uses the words "bag", "shop" and "about", with no icons, to stay icon-free and calm. Confirm, or ask for icons.
5. **Footer newsletter.** The form is a disabled placeholder until Phase 5 (POPIA consent and the provider still need deciding).

### Open questions from the plan, still unanswered

- Final prices and the free-delivery threshold (the announcement bar shows `R[TBD]`; set it in `lib/site-config.ts`).
- Size range and measurements in cm.
- Fabric composition and any performance claims.
- Payment gateway, and which name or entity the accounts sit under (sort this before Phase 4).
- Domain, and a trademark check on "mova".
- Photoshoot date.
- Welcome discount for newsletter sign-ups.
- Business contact email and social handles (placeholders are in `lib/site-config.ts`).

## Placeholder markers in the code

- `TODO-confirm`: copy, values or claims that need Ben's approval.
- `TODO-photo`: images cropped from the reference that need replacing with real photography.

The Phase 5 acceptance check requires none of either marker left.

## Launch checklist (Phase 6)

- [ ] Lighthouse 90+ on mobile in all four categories (home and product pages)
- [ ] WCAG 2.2 AA audit, plus a keyboard and VoiceOver pass
- [ ] SEO: metadata, Product and Organization JSON-LD, sitemap, robots, OG images
- [ ] Analytics with consent gating
- [ ] Domain and Vercel production
- [ ] No `TODO-photo` or `TODO-confirm` left
