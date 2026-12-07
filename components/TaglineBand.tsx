import { CoinLadder } from "./CoinLadder";

// Full-width green band: tagline left, coin ladder right.
// 10 coins (12px to 48px) on laptop, 9 coins on mobile.
export function TaglineBand({ tagline }: { tagline: string }) {
  return (
    <div className="bg-green">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-8 lg:flex-row lg:items-center lg:justify-between lg:px-16 lg:py-16">
        <p className="text-2xl font-semibold leading-tight text-paper lg:text-[32px]">
          {tagline}
        </p>
        <CoinLadder
          count={10}
          min={12}
          max={48}
          gap={10}
          className="hidden shrink-0 lg:block"
        />
        <CoinLadder
          count={9}
          min={9}
          max={34}
          gap={8}
          className="shrink-0 lg:hidden"
        />
      </div>
    </div>
  );
}
