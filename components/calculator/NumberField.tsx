"use client";

import { useId } from "react";
import type { FieldDef } from "@/content/calculator";

type Props = {
  def: FieldDef;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
};

// Label above, helper below, units shown, inline error. Nothing typed here leaves the browser.
export function NumberField({ def, value, error, onChange, onBlur }: Props) {
  const id = useId();
  const helperId = `${id}-help`;
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="block text-[17px] font-semibold text-ink">
        {def.label}
      </label>
      <div
        className={`mt-2 flex h-12 items-center gap-2 rounded-card border bg-white px-4 focus-within:shadow-[0_0_0_4px_rgb(230_242_92/0.45)] ${
          error ? "border-risk" : "border-line focus-within:border-green"
        }`}
      >
        {def.prefix && (
          <span aria-hidden="true" className="text-[19px] text-muted">
            {def.prefix}
          </span>
        )}
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${helperId} ${errorId}` : helperId}
          className="h-full min-w-0 flex-1 bg-transparent text-[19px] text-ink outline-none focus-visible:!shadow-none focus-visible:!outline-none"
        />
        {def.suffix && (
          <span aria-hidden="true" className="shrink-0 text-[15px] text-muted">
            {def.suffix}
          </span>
        )}
      </div>
      <p id={helperId} className="t-small mt-2 text-muted">
        {def.helper}
      </p>
      {error && (
        <p id={errorId} className="t-small mt-1 font-semibold text-risk">
          {error}
        </p>
      )}
    </div>
  );
}
