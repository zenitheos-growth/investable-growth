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
