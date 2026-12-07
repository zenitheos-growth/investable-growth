// All copy here is PLACEHOLDER until Francis confirms it (see PLACEHOLDERS.md).
// Never name Zenitheos Growth in this file. Never promise returns.

export const tagline = "Growth worth investing in.";

export const nav = {
  links: [
    { label: "How it works", href: "#how-it-works" },
    { label: "The method", href: "#method" },
    // No manifesto page yet: placeholder anchor.
    { label: "Manifesto", href: "#manifesto" },
  ],
  cta: { label: "Open the calculator", href: "/calculator" },
};

// Shown on every result view (hard rule 1). Not part of any variant on purpose.
export const disclaimer =
  "A decision aid, not a guarantee of returns. Your numbers stay on this page.";

// Tag on the card until the real investability criteria land (CLAUDE.md section 8).
export const exampleLabel = "Example numbers";

// ---- Hero variants -------------------------------------------------------

export type FieldConfig = {
  id: string;
  label: string;
  helper: string;
  prefix?: string;
  suffix?: string;
  /** Static example value shown on the home-page preview. */
  exampleValue: string;
};

export type TestStatus = "pass" | "close" | "watch";

export type TestsResult = {
  kind: "tests";
  eyebrow: string;
  verdict: string;
  summary: string;
  tests: { label: string; status: TestStatus }[];
};

export type HeroVariant = {
  label: string;
  headline: string;
  subcopy: string;
  cta: string;
  link: { label: string; href: string };
  ctaHref: string;
  bullets: string[];
  card: {
    title: string;
    fields: FieldConfig[];
    /** On mobile, only this many fields show; the rest are reached via the calculator. */
    mobileVisibleFields: number;
    result: TestsResult;
  };
};

// The home page is static: this card is a preview with example numbers, and every
// call to action leads to /calculator. Only variant B is kept (Francis, 2026-12-07).
export const heroVariants = {
  B: {
    label: "Free ad investability check",
    headline: "Are your ads investable?",
    subcopy:
      "Find out whether your ad spend has a case a funder would back: what each client costs, what it returns, and how fast the cash comes back.",
    cta: "Test my ads",
    link: { label: "What the four tests are", href: "#method" },
    ctaHref: "/calculator",
    bullets: [
      "Four tests, one clear answer, about 60 seconds",
      "Built for coaches and agency owners running paid ads",
      "Tells you what to fix first, not just a score",
    ],
    card: {
      title: "Ad investability check",
      mobileVisibleFields: 2,
      fields: [
        {
          id: "spend",
          label: "Monthly ad spend",
          helper: "What you spend on ads each month.",
          prefix: "$",
          exampleValue: "5,000",
        },
        {
          id: "clients",
          label: "New clients per month",
          helper: "Clients you win from those ads.",
          exampleValue: "4",
        },
        {
          id: "value",
          label: "Average client value",
          helper: "Revenue from a typical client.",
          prefix: "$",
          exampleValue: "2,000",
        },
        {
          id: "margin",
          label: "Margin after delivery",
          helper: "What is left after you serve them.",
          suffix: "%",
          exampleValue: "60",
        },
      ],
      // Static example output, replaced by the calculator in steps 4 and 5.
      result: {
        kind: "tests",
        eyebrow: "Are your ads investable?",
        verdict: "Not yet, but close",
        summary:
          "2 of 4 tests pass. Fix cost per client first: it is $50 over what a client returns.",
        tests: [
          { label: "Cost per client vs return", status: "close" },
          { label: "Payback speed", status: "pass" },
          { label: "Cash needed", status: "watch" },
          { label: "Numbers you can evidence", status: "pass" },
        ],
      },
    },
  },
} satisfies Record<string, HeroVariant>;

export const activeVariant: keyof typeof heroVariants = "B";
