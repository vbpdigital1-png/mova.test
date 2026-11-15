# HANDOFF

The full build plan is in `docs/mova-plan.pdf`, with a text export at `docs/mova-plan.txt`. Work follows the phases in section 9, one at a time, and stops at each acceptance check for Ben's sign-off.

## Status: Phase 1 (Foundation) is built and waiting for sign-off

**Acceptance check:** `/styleguide` shows every token and component in its states.

```bash
npm install
npm run dev        # http://localhost:3000/styleguide
npm run build      # production build (lint and type-check included)
```

### Done (session 1, 2026-11-15)

- Scaffolded Next.js 15 (App Router) with TypeScript, Tailwind CSS v4 and ESLint.
- **Brand tokens** are CSS variables in `app/globals.css`, exposed to Tailwind as `bg-canvas`, `text-ink` and so on. They're the single source of truth.
- **Fonts** load through `next/font` with `display: swap` (`lib/fonts.ts`):
  - Fraunces italic (SOFT axis 100) for the wordmark and display text.
  - Instrument Sans for UI and body text.
- **UI primitives** in `components/ui/`:
  - `Button` and `ButtonLink`: primary, secondary and ghost variants, md and sm sizes, full width, and hover/focus/disabled states. Pill shape, 48px tall.
  - `Input`: label, hint and error states, with `aria-describedby` wired up.
  - `Badge`: butter, blush, outline and ink tones.
  - `Wordmark`: typeset placeholder.
- **Layout components** in `components/layout/`:
  - `AnnouncementBar`
  - `Header`: wordmark centred, shop/about on the left, bag count on the right. It can be transparent over a hero and turns solid canvas on scroll.
  - `Footer`: newsletter placeholder, help links, socials, payment marks and the "made to move" line.
- **Site config** in `lib/site-config.ts` holds the nav, the free-delivery threshold, the returns window, socials and payment marks.
- **Routes:** `(shop)` route group with a skip link and a placeholder home page at `/`, plus `/styleguide` (noindex).
- **Images:** the reference collage is saved to `public/images/mova/reference.png`, with five placeholder crops cut from it. See `public/images/mova/README.md`.
- **Global behaviour:** focus rings are visible everywhere, `prefers-reduced-motion` is respected, and tap targets are at least 44px.
- **Checks:** at 375px and 1440px there's no horizontal scroll, and lint and build pass.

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

## Next: Phase 2 (Mock commerce)

Starts only after Ben signs off Phase 1.

- `lib/commerce/types.ts`, using the Product shape from plan section 5.
- `lib/commerce/mock.ts` with the three products. The Set's variants pair a top size with a short size.
- `lib/commerce/index.ts` switches between providers via `COMMERCE_PROVIDER=mock|shopify`.
- `lib/cart/cart-context.tsx` with optimistic updates and the cart ID persisted.
- `CartDrawer` (Radix Dialog, slides in from the right over 300ms, traps focus, closes on Esc or an overlay click) and `FreeDeliveryBar`. Wire the Header bag button to it.
- **Acceptance check:** items can be added and removed, with correct totals, and no backend.

## Decisions for Ben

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
