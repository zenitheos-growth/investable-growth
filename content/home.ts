// All copy here is PLACEHOLDER until Francis confirms it (see PLACEHOLDERS.md).
// Never name Zenitheos Growth in this file. Never promise returns.

import { describeScenario } from "./calculator";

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
          { label: "Delivery capacity", status: "pass" },
        ],
      },
    },
  },
} satisfies Record<string, HeroVariant>;

export const activeVariant: keyof typeof heroVariants = "B";


// ---- Sections below the hero ---------------------------------------------
// PLACEHOLDER copy drawn from the Narrative Strategy and calculator specification docs.
// Francis confirms the final wording (see PLACEHOLDERS.md).

export const howItWorks = {
  id: "how-it-works",
  label: "How it works",
  title: "Three steps, about a minute",
  steps: [
    {
      title: "Enter what you know",
      body: "About a dozen numbers: what a client pays, what it costs to serve and win them, what your team can deliver and the cash you hold.",
    },
    {
      title: "See what limits you",
      body: "The calculator shows the tightest limit on your growth, the ad budget that fits inside it, and what to invest in next.",
    },
    {
      title: "Test it three ways",
      body: "Switch between conservative, base and optimistic to see how sensitive the answer is to the things you are unsure of.",
    },
  ],
  cta: { label: "Open the calculator", href: "/calculator" },
};

export const method = {
  id: "method",
  label: "The method",
  title: "Your ad budget should follow your business, not your ambition",
  intro:
    "Most calculators start with the number of customers you want. This one starts with what your business can profitably win, serve and fund, then works out the ad spend that fits.",
  checksTitle: "The four checks",
  checks: [
    {
      title: "Cost to win a client vs what it returns",
      question: "Does each client leave enough after delivery costs to justify what it costs to win them?",
      body: "Contribution is what is left from a client's payment after refunds and the cost of serving them. You set the share that must remain after paying to win the client. That sets the most you can afford to pay.",
    },
    {
      title: "Payback speed",
      question: "How long until a sale pays back what it cost to win?",
      body: "We count from first contact to money collected, using one sale. Repeat purchases are shown separately and are never counted as cash today.",
    },
    {
      title: "Delivery capacity",
      question: "Can your team serve the clients the ads would bring?",
      body: "We turn your team's hours and the time each client needs into how many clients you can serve well, take away the clients you already have, and spread what is left over how long a client stays.",
    },
    {
      title: "Cash",
      question: "Can you fund the journey and still protect the business?",
      body: "We set aside a reserve (two months of expenses unless you change it) and count what is left to spend on winning clients.",
    },
  ],
  limitTitle: "The tightest limit sets the answer",
  limitBody:
    "Growth is held back by the lowest of these limits, not the most attractive number. If delivery is the limit, more ad spend does not help. If the economics are the limit, more spend makes things worse. Sometimes the next investment is advertising, sometimes it is capacity, and sometimes it is fixing the offer.",
  leavesOutTitle: "What the free calculator leaves out",
  leavesOutBody:
    "It does not look at your funnel conversion rates, how well your tracking reconciles, or whether your numbers are evidenced. Those belong in a deeper investability audit. Every figure here comes from what you enter, and nothing is filled in for you.",
  link: { label: "Try it with your numbers", href: "/calculator" },
};

export const faq = {
  id: "faq",
  label: "Questions",
  title: "Plain answers",
  items: [
    {
      q: "Will this tell me what my ads will earn?",
      a: "No. It is a decision aid, not a forecast. It shows what your own numbers support today. Results depend on the quality of what you enter, and every projection is a hypothesis to test.",
    },
    {
      q: "Do my numbers leave this page?",
      a: "No. The calculator runs in your browser. Nothing you enter is sent, logged or stored.",
    },
    {
      q: "What is contribution?",
      a: "What is left from what a client pays after refunds and the direct cost of serving them. It is the money available to pay for winning the client, before overheads.",
    },
    {
      q: "What is CAC?",
      a: "Customer acquisition cost: what you spend to win one client. Use the same costs each time you measure it, so the figure stays comparable.",
    },
    {
      q: "What do conservative, base and optimistic change?",
      a: `Base uses your numbers as entered. Conservative: ${describeScenario("conservative")} Optimistic: ${describeScenario("optimistic")}`,
    },
    {
      q: "Why does it ask about my team and my cash?",
      a: "Because advertising only works if you can serve the clients it brings and fund the time before their money arrives. A budget set by ambition alone ignores both.",
    },
    {
      q: "Who is it for?",
      a: "Coaches, consultants and agency owners who run paid ads and sell their own services.",
    },
    {
      q: "Which currency does it use?",
      a: "US dollars.",
    },
  ],
};

export const footer = {
  links: [
    { label: "How it works", href: "#how-it-works" },
    { label: "The method", href: "#method" },
    { label: "Questions", href: "#faq" },
    { label: "The calculator", href: "/calculator" },
  ],
};
