# Decisions

One line per non-obvious choice.

- Scope: only `/` is built for now. `/calculator`, `/method`, `/manifesto`, `/legal/terms` and `/legal/privacy` are deferred.
- Hero default is variant B ("Are your ads investable?") because both supplied mockups are B. CLAUDE.md said C; Francis chose B on 2026-12-07. A and C stay switchable in `content/home.ts`.
- Mobile mockup shows 3 of 4 tests while saying "2 of 4 pass". Treated as placeholder; build shows all four rows.
- Hero subcopy keeps "a case a funder would back" from the mockup. Accepted as placeholder copy.
- Scaffolded with create-next-app in a scratch folder and moved in, because the folder already held CLAUDE.md, the mockups and the logo kit.
- Next.js 16 with Tailwind v4: there is no `tailwind.config`. Brand tokens live in `app/globals.css` (`:root` variables plus `@theme inline`).
- `@types/node` raised from 20 to 24 because Vitest 5 requires 22+ (Node here is v24).
- Removed the create-next-app boilerplate SVGs from `public/`.
- Brand assets copied from the v7 kit into `public/brand/` (`lockups-colour`, `png`, `kit`). The `palettes` folder is not used by the site and was left out.
- Nav "Manifesto" has no page yet; it points to a placeholder anchor.
- Legal footer text is omitted until the legal pages and wording exist (Zenitheos appears only there).
- Hosting is Netlify, not Vercel (Francis, 2026-12-07). Netlify builds Next.js through its own runtime; no code change needed.
- Page container is `max-w-[1440px]` with 64px side padding on laptop (24px mobile) to match the 1440 mockups. CLAUDE.md's 1200px max is honoured by the hero grid content, not the outer shell.
- Desktop nav appears from 1024px; below that the two-line menu icon opens a simple panel.
- Header lives in `app/layout.tsx` so future pages inherit it. The tagline band lives in the page.
- Hero variants are one object in `content/home.ts` (`heroVariants`, `activeVariant`). Only B exists so far; A (score out of 100) and C (suggested budget) are added in steps 4/5 with their result renderers, so the one-line switch works by the end.
- The disclaimer and the "Example numbers" tag are constants outside the variants, so every result view carries them (hard rule 1).
- Status pills: "Close" and "Watch" use a 16% tint of `--caution` mixed with white via `color-mix`, and "Pass" uses `--green-100` with `--positive` text. No new hex colours; status is always a text label.
- Card label is 11px on mobile (12px on laptop) so it fits on one line beside "Example numbers", as in the mobile mockup.
- Heading colour lives in `@layer base` so utility classes (for example `text-lemon-deep`) can override it.
- Home page is static (Francis, 2026-12-07): the card is a non-interactive preview with example numbers and every CTA leads to `/calculator`. `/calculator` is back in scope; a placeholder page exists until the engine is built.
- Hero variants A and C dropped; only B remains.
- Currency is USD ($) (Francis, 2026-12-07). The workbook and scenario docs use naira; figures are ported as plain numbers.
- Evidence labels, funnel conversion inputs, the acquisition ceiling and the six-month cash plan are out of this calculator; they belong to the paid Investability Audit (Francis, 2026-12-07).
- Scenario toggle (Conservative / Base / Optimistic) keeps the workbook's multiplier logic. "Optimistic" is the workbook's "Upside".
- Where the source docs are arithmetically wrong or rounded, the engine uses exact arithmetic. Scenarios doc says economic ceiling "approximately 5.85" customers; 195,000 / 66,666.67 is 2.925. Doc rounds media budget to 133,360; exact is 133,333.33.
- "Example numbers" tag is removed from the calculator, kept on the static home preview.
- Engine lives in `lib/calculators/` (types, settings, validate, engine, tests). It replaces the planned `score()` stub: the workbook is the source of the rules.
- Engine inputs (Francis, 2026-12-07): unit price, refund rate, fulfilment cost per customer, previous CAC, repeat-purchase rate, sales cycle days, current clients, hours per customer per week, delivery hours available per week, months a client stays, monthly expenses, cash on hand. Advanced defaults: keep 50% of contribution after CAC, 85% utilisation, reserve = 2 months of expenses, payback tolerance 3 months.
- Three ceilings (economic, operational, financial). The acquisition ceiling and funnel maths are dropped. Economic ceiling stays as the workbook defines it (allowable CAC / CAC); below 1 means CAC is above the limit.
- Scenario multipliers: with no funnel inputs, CAC is scaled by cost-per-lead factor / close-rate factor (conservative 1.5625, optimistic 0.7826). Delivery cost and hours factors apply as in the workbook. Price factor is 1 in all scenarios.
- Conservative delivery factor applies to the single fulfilment cost input. The workbook applied it to delivery cost only, not "other variable" cost, so conservative contribution differs slightly from the workbook (369,000 vs 372,000 on the coach case).
- Payback: months = max(1, ceil(sales cycle days / 30)) if one sale's contribution covers CAC, else not recovered. Repeat purchases appear only as a separate longer-horizon figure.
- Path rules: economics fail -> repair; operational ceiling lowest -> expand capacity first; otherwise fill capacity. Expansion cost and lead time are not modelled.
- Tests use the workbook's coach and agency cases as plain numbers. The agency capacity uses one delivery resource (100 hours/week, 10 hours per client) instead of the workbook's role-by-role slots, so the agency cases are not reproduced exactly.
- `/calculator` (step 5): one client component (`CalculatorApp`) holds the form state in memory only. No network calls, no cookies, no storage; confirmed in a browser run (no fetch/XHR, storage length 0). Results update 200ms after typing stops; field errors show after a field is first left.
- Fields start empty (nothing is silently filled). Only the four "Your rules" policy fields are pre-filled, with the agreed defaults, inside an optional section. "Try it with example numbers" is a user-triggered button, not a default.
- Scenario toggle is a radio group styled as a segmented control (native keyboard and screen-reader support). The description under it is generated from the engine's factors so it cannot drift.
- The economic ceiling is shown as headroom (for example "1.63x headroom", or "Above the limit"), not as a customer count, because it is a ratio of allowable CAC to CAC.
- Mobile: the result sits below the form, so a bar pinned to the bottom shows the media budget with a "See result" link until the result is on screen.
- Copy as plain text only; no numbers go into the URL.
- Percent fields are typed as percentages and converted to fractions before the engine runs. Engine messages about fractions are translated in the form.
- Step 6: `/` now has How it works, The method, a FAQ and a footer. Copy is drawn from the Narrative Strategy and calculator specification docs and kept in `content/home.ts`. The FAQ is native `<details>` (no script).
- The method section describes "four checks" (cost to win vs return, payback, delivery capacity, cash) because those are what the calculator really computes. The static preview's fourth row changed from "Numbers you can evidence" to "Delivery capacity" to match. Evidence, funnel and tracking are named as audit territory.
- Full-report CTA on `/calculator` (Francis, 2026-12-07): shown only after a result exists, so it never gates the result. Email capture and PDF delivery are not built; the button reveals a note saying so and sends nothing. When capture ships, the "your numbers stay on this page" lines (home preview, FAQ, footer, calculator) must be revisited together, with explicit opt-in and a note on what is sent (CLAUDE.md section 9 and hard rule 5).
- Footer carries no legal entity text; that stays on the legal pages, which are not built.
- "Details" summaries use an explicit +/x indicator because a flex summary hides the browser marker.
- Favicon (Francis, 2026-12-07): coloured micro mark on a Ledger Green tile with paper coins and the lemon ring, built from the kit's own favicon geometry (same 0.86 scale and tile) with brand colours. Files `favicon-colour.svg`, `-16/-32.png`, `.ico` and `apple-touch-icon-colour.png` in `public/brand/kit/`. The mark is not redrawn. At 16px the lemon ring is a speck; the coin cluster still reads. Still to test in a real browser tab (CLAUDE.md section 5).
- pp/favicon.ico (the default Next.js icon from create-next-app) replaced with the coloured icon, since Next serves it at /favicon.ico ahead of the metadata icons.

## Step 7: metadata, SEO and accessibility
- Site origin comes from `NEXT_PUBLIC_SITE_URL`, then Netlify's `URL`, then localhost (`lib/site.ts`). Set `NEXT_PUBLIC_SITE_URL` in Netlify once the domain is chosen, so canonicals, the sitemap and social images use it.
- `sitemap.xml` and `robots.txt` are generated (`app/sitemap.ts`, `app/robots.ts`); both pages are listed and indexable.
- Open Graph image is a static 1200x630 PNG (stacked white lockup on Ledger Green, with the tagline), at `app/opengraph-image.png` and a copy in `app/calculator/`, because a page that sets its own `openGraph` does not inherit the root image. Twitter uses the same image.
- Accessibility pass at 360, 768 and 1024: no horizontal overflow, one h1 per page, landmarks present, all controls named or labelled, and every visible control at least 44px (logo link, desktop nav links and calculator inputs were enlarged). Added a "Skip to content" link.
- The calculator page has no footer; the footer's in-page anchors point at the home page, so it is left off for now.
