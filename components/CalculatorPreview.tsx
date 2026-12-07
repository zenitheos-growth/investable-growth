import Link from "next/link";
import { disclaimer, exampleLabel, type HeroVariant } from "@/content/home";
import { ResultPanel } from "./ResultPanel";

type Card = HeroVariant["card"];

// Static preview of the calculator. It computes nothing and has no inputs: the values
// are labelled example numbers, and the call to action leads to /calculator.
export function CalculatorPreview({ card }: { card: Card }) {
  const hiddenCount = card.fields.length - card.mobileVisibleFields;

  return (
    <section
      aria-label={card.title}
      className="rounded-calc border border-line bg-white p-5 lg:p-7"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="t-label whitespace-nowrap !text-[11px] text-lemon-deep lg:!text-[12px]">
          {card.title}
        </h2>
        <span className="t-small shrink-0 text-muted">{exampleLabel}</span>
      </div>

      <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-4 lg:grid-cols-2">
        {card.fields.map((field, i) => (
          <div
            key={field.id}
            className={i >= card.mobileVisibleFields ? "hidden lg:block" : undefined}
          >
            <dt className="text-[17px] font-semibold text-ink">{field.label}</dt>
            <dd className="mt-2 flex h-12 items-center gap-2 rounded-card border border-line bg-white px-4 text-[19px] text-ink">
              {field.prefix && <span className="text-muted">{field.prefix}</span>}
              <span className="flex-1">{field.exampleValue}</span>
              {field.suffix && <span className="text-muted">{field.suffix}</span>}
            </dd>
            <dd className="t-small mt-2 text-muted">{field.helper}</dd>
          </div>
        ))}
      </dl>

      {hiddenCount > 0 && (
        <Link
          href="/calculator"
          className="t-small mt-5 flex min-h-11 items-center text-muted underline underline-offset-4 lg:hidden"
        >
          + {hiddenCount} more questions. About 60 seconds.
        </Link>
      )}

      <div className="mt-5">
        <ResultPanel result={card.result} />
      </div>

      <p className="t-small mt-5 text-muted">{disclaimer}</p>
    </section>
  );
}
