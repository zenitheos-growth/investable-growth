import type { TestStatus } from "@/content/home";

// Status is always a text label, never colour alone. Tints are derived from the
// brand status tokens, so no new colours are introduced.
const styles: Record<TestStatus, { label: string; className: string }> = {
  pass: {
    label: "Pass",
    className: "bg-green-100 text-positive",
  },
  close: {
    label: "Close",
    className:
      "bg-[color-mix(in_srgb,var(--caution)_16%,var(--white))] text-caution",
  },
  watch: {
    label: "Watch",
    className:
      "bg-[color-mix(in_srgb,var(--caution)_16%,var(--white))] text-caution",
  },
};

export function StatusPill({ status }: { status: TestStatus }) {
  const s = styles[status];
  return (
    <span
      className={`inline-flex min-w-[60px] justify-center rounded-full px-3 py-1 text-[15px] font-semibold leading-5 ${s.className}`}
    >
      {s.label}
    </span>
  );
}
