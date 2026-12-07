# CLAUDE.md: Investable Growth website

You are building the launch website for **Investable Growth**. Read this whole file before writing code. When this file and a request disagree, ask. When this file is silent, pick the simplest option that fits the brand rules below and note the decision in `DECISIONS.md`.

## 1. What this is

Investable Growth is an economics-led approach to business growth: growth treated as an investment that should deserve capital, not an expense line. The site's job is to get visitors to use a free **calculator** within seconds, then understand the method.

- **Tagline:** Growth worth investing in.
- **Core promise:** Make growth more economically intelligent, more measurable and more investable.
- **Primary visitors:** coaches and agency owners who run paid ads.
- **First action:** use the calculator. Everything on the home page serves that action.
- **Owner:** Francis Val-Neboh. He decides copy, pricing, claims and anything legal. Ask him; do not invent.

### Hard rules (never break these)

1. **Never promise or imply guaranteed returns.** Every result view carries: *A decision aid, not a guarantee of returns.*
2. **Zenitheos Growth** (the parent company) appears **only** on legal pages and in legal footer text. Never in the header, hero, nav, metadata titles or marketing copy.
3. **Co-funding** is part of the offer but is **not led with**. It may appear lower on the page or in the method section. Never in the hero, never as a headline.
4. No fake testimonials, client logos, user counts, ratings or "as seen in" bars. If there is no real proof yet, leave the space out.
5. "Your numbers stay on this page" is a promise. The calculator runs fully in the browser. No calculator inputs are sent to a server, logged or stored unless Francis explicitly adds an opt-in email capture later (see section 9).

## 2. Stack and project setup

Use these defaults unless Francis says otherwise:

- **Next.js (App Router) + TypeScript**, deployed on Vercel.
- **Tailwind CSS** with the design tokens below mapped into `tailwind.config` and CSS variables.
- **Inter** via `next/font/google` (weights 300, 400, 500, 600, 700). Use `font-variant-numeric: tabular-nums` on every number.
- No component library. Small hand-built components.
- Calculator logic in plain, pure TypeScript in `lib/calculators/` with unit tests (Vitest). No UI in that folder.
- Analytics: privacy-friendly (Plausible or similar), no cookies by default. Ask before adding anything else.

Commands to keep working: `npm run dev`, `npm run build`, `npm run lint`, `npm run test`. Do not leave the build failing.

## 3. Pages for launch

| Route | Purpose |
|---|---|
| `/` | Calculator landing page: hero with the live calculator, then short method section, FAQ, footer |
| `/calculator` | Full calculator experience (same logic, more questions, shareable result) |
| `/method` | How investability is scored; plain language, assumptions visible |
| `/manifesto` | The foundational manifesto (content supplied by Francis, see section 10) |
| `/legal/terms`, `/legal/privacy` | Legal pages. **Only place Zenitheos Growth is named** |

Build the landing page first, then the calculator, then the rest.

## 4. Brand tokens

Define as CSS variables and Tailwind colours. Do not introduce colours outside this table without asking.

| Token | Hex | Use |
|---|---|---|
| `--green` (Ledger Green) | `#0F3D2E` | Primary: headings, buttons, dark surfaces |
| `--paper` | `#F3F5EC` | Default page background (never pure white for large areas) |
| `--lemon` | `#E6F25C` | Accent **on dark surfaces only** |
| `--lemon-deep` | `#5B6B00` | The accent on light surfaces (labels, small highlights) |
| `--ink` | `#17201B` | Body text |
| `--muted` | `#5A6359` | Captions, helper text |
| `--line` | `#D6DACE` | Borders, dividers |
| `--green-700` | `#2F6B55` | Secondary buttons, chart series 2 |
| `--green-500` | `#5E8F7B` | Chart series 3, decorative; **never text** |
| `--green-100` | `#DCE7DF` | Tags, selected rows, soft panels |
| `--positive` | `#2A7A4B` | Passes a test |
| `--caution` | `#8A5A00` | Borderline |
| `--risk` | `#B0362B` | Fails a test |
| `--info` | `#2F5D8A` | Neutral notes |
| `--white` | `#FFFFFF` | Cards and inputs |

Rules:
- Lemon `#E6F25C` is never used as text or a fill on paper or white (fails contrast). On light, use `--lemon-deep`.
- Lemon stays under about 5% of any screen. Roughly 55% paper, 25% green, 12% ink, 5% tints, 3% lemon.
- Status colours are never the only signal: pair with a label or icon.
- Lemon is a highlight, not a status. Do not use it for "success".
- Contrast target: WCAG AA (4.5:1) for text. Touch targets at least 44px.

### Type scale (Inter)

| Style | Size / line | Weight | Tracking |
|---|---|---|---|
| Display | 72 / 76 | 700 | -3% |
| H1 (hero laptop 68, mobile 42) | 48 / 54 | 700 | -2% to -3.5% |
| H2 | 32 / 40 | 600 | -1% |
| H3 | 22 / 30 | 600 | 0 |
| Body | 17 / 27 | 400 | 0 |
| Small | 14 / 21 | 400 | 0 |
| Label | 12 | 600 | +10%, UPPERCASE, `--lemon-deep` or muted |

Sentence case everywhere, headings included. Body never below 16px on web. Use `text-wrap: balance` on headings.

### Layout and shape

- 8px base unit (8, 16, 24, 32, 48, 64, 96). Max content width 1200px (the mockups use 64px side padding on a 1440 canvas). Section padding 96px desktop, 56px mobile.
- Radius: 12px cards and inputs, 20px for the big calculator card, 10px buttons, 999px pills.
- 1px borders in `--line`. Shadows are rare (floating menus only). Prefer a 2px green rule above a section over a filled box.
- Motion: 150 to 250ms ease-out, functional only. Numbers may count up once on first view, never loop. Respect `prefers-reduced-motion`.

## 5. Logo and brand assets

The mark is a capital **G made of growing coins** around a hollow seed ring. It is a G, not a spiral. Do not redraw, recolour, rotate, stretch or add effects.

Assets live in `public/brand/` (copy from the kit Francis supplies, `Investable Growth G coin logo kit v7`):

- `lockups-colour/`: horizontal and stacked lockups in Ledger Green and Signal Ink, on light and on dark, SVG plus transparent and opaque PNG.
- `png/`: the default and micro marks in colour and in black and white.
- `kit/`: monochrome files, `favicon.svg`, `favicon.ico`, 16/32/48 PNG, `apple-touch-icon.png`, `app-icon-512.png`.

Usage:
- **Default mark** (ring plus eight coins): from 24px up. **Micro mark** (ring plus seven coins): below 24px and favicons only.
- **On light backgrounds** use the Ledger Green lockup with the deep-lemon ring. **On dark/green backgrounds** use the paper-coloured lockup with the bright lemon ring. Never put the light-background file on a dark surface.
- Header: horizontal lockup, **262px wide on laptop**, **158px on mobile**. Minimum widths: horizontal 160px, stacked 96px.
- Clear space: all sides at least the diameter of the largest coin (about 37% of the mark width).
- The favicon at 16px is the weakest asset. Test it in a real browser tab and report back if it fails; do not silently change the mark.
- Use `<img>`/`next/image` with real `alt="Investable Growth"` on the header logo; decorative marks get `alt=""`.

### The coin ladder (the one graphic device)

A row of circles growing left to right, with a **lemon first coin** and the rest paper (on green) or green (on paper). Used as a divider, progress indicator or section header. Always grow left to right, never shrink, only one lemon seed. Build it as a small CSS/SVG component, not an image.

## 6. Voice and content rules

Sound like a careful investor explaining things to a smart owner: plain, specific, honest about uncertainty.

- Lead with the economics: cost, payback, cash, risk. Short sentences, one idea each.
- Say what is uncertain. Forecasts are hypotheses, not facts.
- Define a term the first time: payback, contribution, incrementality.
- Never use: guarantees, "10x", skyrocket, explode, secret, hack. No shaming ("your funnel is broken"); say what must be true instead.
- Supporting lines (use sparingly): *Don't just spend to grow. Build growth worth investing in.* / *Growth, governed by economics.* / *Turn growth spending into investment decisions.* / *Invest in growth. Not just growth activity.*
- Product family naming: **Investable** + one word (Ads, Funnels, Offers, Acquisition, Retention, Operations, Analytics).
- All copy currently in the mockups is **placeholder** unless Francis confirms it. Keep copy in one content file (`content/home.ts`) so it can change without touching components.

## 7. Landing page (`/`): hero

Two reference mockups exist for laptop (1440px) and mobile (390px). Build to match them.

**Laptop:** header (lockup left; nav "How it works", "The method", "Manifesto"; primary button "Open the calculator" right). Hero is a two-column grid, `1.05fr 1fr`, gap 72px, vertically centred. Left: label, H1 at 68px/1.03, subcopy 21px in `--muted` (max 560px), primary button plus an underlined text link (2px lemon underline), then three tick bullets. Right: the calculator card. Bottom: a full-width green band with the tagline left and the coin ladder (10 coins, 12px to 48px) right.

**Mobile:** single column: header with logo and menu icon, label, H1 at 42px, subcopy 17px, full-width primary button, text link, tick bullets, then the calculator card (two fields visible plus "+ 2 more questions"), then the green band with a 9-coin ladder.

**Hero headline is still undecided.** Build the hero as config-driven so the headline, subcopy, button, bullets, fields and result renderer come from one variant object. The three candidates:

- **A:** "Is your growth worth investing in?", button "Check my investability"
- **B:** "Are your ads investable?", button "Test my ads", result shown as a verdict plus four tests
- **C:** "How much should you spend on ads?", button "Find my budget", result shown as a suggested monthly budget

Default to **C** until Francis decides (recommended: it is the question owners already ask, and "investable" appears in the result). Switching variants must be a one-line config change.

## 8. Calculator

### Inputs (variant-dependent; all numeric, all validated)
Monthly ad spend, new clients per month, average client value, margin after delivery (%). Variant C instead uses: average client value, margin after delivery (%), cost to book a call, calls that become clients (%).

Rules: labels above fields, helper text below, units shown ($, %), sensible min/max, no negative numbers, clear inline errors, keyboard friendly, `inputmode="decimal"`, live recalculation as the user types (debounced). The result updates in place; do not reload or navigate.

### Outputs
Always show: cost to win a client, contribution per client, the gap between them, and the assumptions used. Then, depending on variant, an investability score out of 100 with a verdict ("Fixable"), a four-test verdict, or a suggested monthly budget with cash at risk in month one.

### Logic: placeholder, do not treat as the method
The reference arithmetic in the mockups:
- cost per client = monthly spend / clients won (or, variant C, cost per booked call / close rate)
- contribution per client = average client value x margin
- gap per client = contribution - cost per client
- variant C budget = cost per client x clients the business can serve; cash at risk in month one = that budget

**The real scoring rules (the "investability criteria") are Francis's and live in the Narrative Strategy doc. They are not implemented yet.** Build `lib/calculators/` with a clearly named `score()` stub returning the mockup example values for the example inputs, a `// TODO(francis): replace with real criteria` marker, and tests for the arithmetic above. Never present stub output as real analysis on a production build: gate it behind an `EXAMPLE_NUMBERS` label ("Example numbers" tag on the card, as in the mockups) until the real rules land.

### Result UI
Result card per the mockups: green panel, label in lemon, large tabular figure, status pill, rows with hairline dividers, and the line "A decision aid, not a guarantee of returns. Your numbers stay on this page." Show assumptions on request ("Show my assumptions"). Offer copy/share of the result as plain text; no account required to see a result.

## 9. Lead capture (not in scope yet)

No email capture at launch unless Francis asks. If added later: explicit opt-in only, after the result is shown (never gating it), one field, plain-language consent line, and a clear note on what is sent. Do not send calculator inputs anywhere without consent.

## 10. Content you must ask Francis for (do not invent)

- The investability criteria and scoring weights (Narrative Strategy doc).
- Final hero headline (A, B or C) and all final copy.
- The manifesto text for `/manifesto` (source docs: *Investable_Growth_Manifesto.docx*, *The Investable Growth Manifesto.docx*).
- Legal text for terms and privacy, and the exact legal entity wording for Zenitheos Growth.
- Domain, contact email, social handles, analytics choice.
- Whether the footer shows any proof or case studies (default: none).

Until supplied, use clearly labelled placeholder content and list every placeholder in `PLACEHOLDERS.md`.

## 11. Quality bar

- **Mobile first.** Test at 360, 390, 768, 1024, 1440. No horizontal scroll at any width.
- **Accessibility:** semantic HTML, one `h1` per page, visible focus (2px green outline plus a soft lemon-tint halo), labelled inputs, `aria-live="polite"` on the result, colour never the only signal, tab order matches reading order.
- **Performance:** Lighthouse 95+ on Performance, Accessibility, Best Practices, SEO for `/`. SVG for logo and coin ladder. No layout shift when the result updates.
- **SEO:** unique title and description per page, Open Graph image (stacked lockup on Ledger Green with the tagline), `sitemap.xml`, `robots.txt`, canonical URLs. Titles never mention Zenitheos.
- **Responsiveness of the card:** inputs stack to one column on mobile, two columns on laptop.

## 12. How to work

1. Start with a short plan and the file tree. Confirm the stack choice only if something blocks it.
2. Build in this order: tokens and fonts, layout shell and header, hero and calculator card (static), calculator logic with tests, live wiring, remaining pages, metadata and SEO, accessibility pass.
3. Commit in small steps with clear messages. Keep `DECISIONS.md` (one line per non-obvious choice) and `PLACEHOLDERS.md`.
4. After each page, run the build, lint and tests, then view it at 390px and 1440px and fix what looks wrong before moving on.
5. Prefer plain, readable code and a few components over clever abstractions. Do not add dependencies without a reason written in `DECISIONS.md`.
6. If a request would break a hard rule in section 1, stop and say so.

## 13. Definition of done (launch)

- Landing page matches the laptop and mobile mockups, and the hero variant is switchable by config.
- Calculator works live in the browser, with tested arithmetic, and is clearly labelled as example numbers until Francis supplies the real criteria.
- All pages in section 3 exist, with real or clearly labelled placeholder content.
- Zenitheos Growth appears only on legal pages. No guarantee-style claims anywhere. No fake proof.
- Lighthouse, accessibility and responsive checks pass. Favicon tested in a real tab.
- `PLACEHOLDERS.md` lists everything still waiting on Francis.
