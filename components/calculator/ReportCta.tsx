"use client";

import { useState } from "react";
import { reportCta } from "@/content/calculator";

// Shown only once a result exists, so it never gates the result.
// Email capture is not built yet: the button reveals an honest note and sends nothing.
export function ReportCta() {
  const [open, setOpen] = useState(false);

  return (
    <section
      aria-labelledby="report-cta-title"
      className="mt-4 rounded-card border border-line border-t-2 border-t-green bg-white p-5"
    >
      <h3 id="report-cta-title" className="text-[19px] font-semibold leading-[26px]">
        {reportCta.title}
      </h3>
      <p className="mt-2 text-[16px] leading-6 text-muted">{reportCta.body}</p>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="report-cta-panel"
        onClick={() => setOpen((v) => !v)}
        className="mt-4 inline-flex min-h-[52px] w-full items-center justify-center rounded-btn bg-green px-6 text-[17px] font-semibold text-paper transition-colors duration-200 ease-out hover:bg-green-700 sm:w-auto"
      >
        {reportCta.button}
      </button>
      {open && (
        <p
          id="report-cta-panel"
          role="status"
          className="t-small mt-4 rounded-card bg-green-100 p-4 text-ink"
        >
          {reportCta.notLive}
        </p>
      )}
    </section>
  );
}
