import Image from "next/image";

// Horizontal lockup for light backgrounds (Ledger Green + deep-lemon ring).
// 262px wide on laptop, 158px on mobile (CLAUDE.md section 5). Never use on a dark surface.
export function Logo() {
  return (
    <Image
      src="/brand/lockups-colour/lockup-horizontal-ledger-green-on-light.svg"
      alt="Investable Growth"
      width={541}
      height={124}
      priority
      className="h-auto w-[158px] lg:w-[262px]"
    />
  );
}
