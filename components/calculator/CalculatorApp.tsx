"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  calculate,
  validateInputs,
  type BusinessType,
  type CalculatorInputs,
  type Scenario,
} from "@/lib/calculators";
import {
  businessTypes,
  describeScenario,
  exampleValues,
  groups,
  scenarioLabels,
  type FieldDef,
  type NumericKey,
} from "@/content/calculator";
import { money, num, parseInput } from "./format";
import { NumberField } from "./NumberField";
import { ResultView } from "./ResultView";
import { ScenarioToggle } from "./ScenarioToggle";

type Values = Record<NumericKey, string>;

const allFields: FieldDef[] = groups.flatMap((g) => g.fields);

function emptyValues(): Values {
  const v = {} as Values;
  for (const f of allFields) v[f.key] = f.defaultValue ?? "";
  return v;
}

/** Turns what was typed into engine inputs. Percent fields become fractions; blanks stay NaN. */
function toInputs(values: Values, businessType: BusinessType): CalculatorInputs {
  const n = {} as Record<NumericKey, number>;
  for (const f of allFields) {
    const parsed = parseInput(values[f.key]);
    n[f.key] = f.kind === "percent" ? parsed / 100 : parsed;
  }
  return { businessType, ...n };
}

function useDebounced<T>(value: T, ms: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return debounced;
}

function display(f: FieldDef, text: string): string {
  const v = parseInput(text);
  if (Number.isNaN(v)) return "Not entered";
  if (f.kind === "money") return money(v);
  if (f.kind === "percent") return `${num(v, 2)}%`;
  return `${num(v, 2)}${f.suffix ? ` ${f.suffix}` : ""}`;
}

// The whole calculator runs in the browser. No input is sent, logged or stored.
export function CalculatorApp() {
  const [values, setValues] = useState<Values>(emptyValues);
  const [businessType, setBusinessType] = useState<BusinessType>("coach");
  const [scenario, setScenario] = useState<Scenario>("base");
  const [touched, setTouched] = useState<Set<NumericKey>>(new Set());

  // Errors follow what is typed right now; the result follows it after a short pause.
  const liveIssues = useMemo(
    () => validateInputs(toInputs(values, businessType)),
    [values, businessType],
  );
  const errorFor = (key: NumericKey): string | undefined => {
    if (!touched.has(key)) return undefined;
    const def = allFields.find((f) => f.key === key);
    const text = values[key].trim();
    if (text !== "" && Number.isNaN(parseInput(text))) return "Enter a number, like 1500.";
    const issue = liveIssues.find((i) => i.field === key);
    if (!issue || !def) return undefined;
    // The engine works in fractions; people type percentages.
    if (def.kind === "percent" && issue.message.includes("above")) {
      return `${def.label} cannot be above 100%.`;
    }
    if (def.kind === "percent" && issue.message.includes("below")) {
      return `${def.label} cannot be below 0%.`;
    }
    return issue.message;
  };

  const settled = useDebounced(values, 200);
  const result = useMemo(
    () => calculate(toInputs(settled, businessType), scenario),
    [settled, businessType, scenario],
  );

  // Mobile: a bar pinned to the bottom shows the headline number until the full result is on screen.
  const resultRef = useRef<HTMLElement>(null);
  const [resultVisible, setResultVisible] = useState(false);
  useEffect(() => {
    const el = resultRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setResultVisible(entry.isIntersecting), {
      threshold: 0.15,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const assumptions = allFields.map((f) => ({ label: f.label, value: display(f, settled[f.key]) }));

  function setValue(key: NumericKey, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function touch(key: NumericKey) {
    setTouched((prev) => new Set(prev).add(key));
  }

  function loadExample() {
    setValues({ ...emptyValues(), ...exampleValues } as Values);
    setTouched(new Set());
  }

  function clearAll() {
    setValues(emptyValues());
    setTouched(new Set());
  }

  return (
    <div className="grid gap-10 pb-20 lg:grid-cols-[1.1fr_1fr] lg:gap-[72px] lg:pb-0">
      <form
        onSubmit={(e) => e.preventDefault()}
        noValidate
        aria-label="Calculator questions"
        className="space-y-10"
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <button
            type="button"
            onClick={loadExample}
            className="min-h-11 text-[16px] font-semibold text-green underline decoration-lemon decoration-2 underline-offset-[6px]"
          >
            Try it with example numbers
          </button>
          <button type="button" onClick={clearAll} className="t-small min-h-11 text-muted underline underline-offset-4">
            Clear all
          </button>
        </div>

        <fieldset>
          <legend className="t-label text-lemon-deep">I am a</legend>
          <div className="mt-3 grid max-w-[420px] grid-cols-2 gap-1 rounded-card border border-line bg-white p-1">
            {businessTypes.map((b) => (
              <div key={b.value} className="relative">
                <input
                  type="radio"
                  name="businessType"
                  id={`type-${b.value}`}
                  value={b.value}
                  checked={businessType === b.value}
                  onChange={() => setBusinessType(b.value)}
                  className="peer sr-only"
                />
                <label
                  htmlFor={`type-${b.value}`}
                  className="flex min-h-11 cursor-pointer items-center justify-center rounded-[8px] px-2 text-center text-[15px] font-semibold text-ink transition-colors duration-150 ease-out peer-checked:bg-green peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-green"
                >
                  {b.label}
                </label>
              </div>
            ))}
          </div>
        </fieldset>

        {groups.map((group) => {
          const body = (
            <>
              <p className="t-small mt-2 text-muted">{group.intro}</p>
              <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                {group.fields.map((f) => (
                  <NumberField
                    key={f.key}
                    def={f}
                    value={values[f.key]}
                    error={errorFor(f.key)}
                    onChange={(v) => setValue(f.key, v)}
                    onBlur={() => touch(f.key)}
                  />
                ))}
              </div>
            </>
          );
          return group.advanced ? (
            <details key={group.id} className="group rounded-card border border-line bg-white px-4 open:pb-4">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-[19px] font-semibold text-green [&::-webkit-details-marker]:hidden">
                <span>
                  {group.title} <span className="t-small font-normal text-muted">(optional)</span>
                </span>
                <span
            aria-hidden="true"
            className="shrink-0 text-[24px] font-normal leading-none transition-transform duration-200 ease-out group-open:rotate-45"
          >
            +
          </span>
              </summary>
              {body}
            </details>
          ) : (
            <section key={group.id} className="border-t-2 border-green pt-5">
              <h2 className="t-h3">{group.title}</h2>
              {body}
            </section>
          );
        })}
      </form>

      <aside
        id="result"
        ref={resultRef}
        aria-label="Result"
        className="scroll-mt-4 lg:sticky lg:top-6 lg:self-start"
      >
        <div className="mb-5">
          <ScenarioToggle value={scenario} onChange={setScenario} />
        </div>
        <ResultView
          result={result}
          assumptions={assumptions}
          scenarioNote={`${scenarioLabels[scenario]} scenario. ${describeScenario(scenario)}`}
        />
      </aside>

      {result.status === "ok" && !resultVisible && (
        <a
          href="#result"
          className="fixed inset-x-0 bottom-0 z-20 flex min-h-14 items-center justify-between gap-4 bg-green px-5 py-3 text-paper lg:hidden"
        >
          <span>
            <span className="block text-[13px] text-paper/80">Recommended monthly media budget</span>
            <span className="text-[20px] font-bold leading-6">{money(result.plan.mediaBudget)}</span>
          </span>
          <span className="shrink-0 rounded-btn bg-lemon px-4 py-2 text-[15px] font-semibold text-green">
            See result
          </span>
        </a>
      )}
    </div>
  );
}
