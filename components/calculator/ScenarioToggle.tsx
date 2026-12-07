"use client";

import { SCENARIOS, type Scenario } from "@/lib/calculators";
import { describeScenario, scenarioLabels } from "@/content/calculator";

type Props = { value: Scenario; onChange: (s: Scenario) => void };

// Three radio buttons styled as a segmented control, so keyboard and screen readers work natively.
export function ScenarioToggle({ value, onChange }: Props) {
  return (
    <fieldset>
      <legend className="t-label text-lemon-deep">Scenario</legend>
      <div className="mt-3 grid grid-cols-3 gap-1 rounded-card border border-line bg-white p-1">
        {SCENARIOS.map((s) => (
          <div key={s} className="relative">
            <input
              type="radio"
              name="scenario"
              id={`scenario-${s}`}
              value={s}
              checked={value === s}
              onChange={() => onChange(s)}
              className="peer sr-only"
            />
            <label
              htmlFor={`scenario-${s}`}
              className="flex min-h-11 cursor-pointer items-center justify-center rounded-[8px] px-2 text-center text-[15px] font-semibold text-ink transition-colors duration-150 ease-out peer-checked:bg-green peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-green"
            >
              {scenarioLabels[s]}
            </label>
          </div>
        ))}
      </div>
      <p className="t-small mt-3 text-muted" aria-live="polite">
        {describeScenario(value)}
      </p>
    </fieldset>
  );
}
