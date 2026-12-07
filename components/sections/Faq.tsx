import { faq } from "@/content/home";

// Native <details> gives keyboard and screen-reader behaviour with no script.
export function Faq() {
  return (
    <section
      id={faq.id}
      aria-labelledby="faq-title"
      className="mx-auto max-w-[1440px] scroll-mt-6 px-4 py-14 lg:px-16 lg:py-24"
    >
      <div className="grid gap-8 border-t-2 border-green pt-6 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:pt-8">
        <div>
          <p className="t-label text-lemon-deep">{faq.label}</p>
          <h2 id="faq-title" className="t-h2 mt-3">
            {faq.title}
          </h2>
        </div>

        <div className="border-b border-line">
          {faq.items.map((item) => (
            <details key={item.q} className="group border-t border-line">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-[19px] font-semibold text-green [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="shrink-0 text-[24px] font-normal leading-none transition-transform duration-200 ease-out group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-[680px] pb-5 text-[17px] leading-[27px] text-ink">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
