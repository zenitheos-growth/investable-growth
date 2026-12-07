type Props = {
  /** Number of coins. */
  count: number;
  /** Diameter of the first and last coin, in px. Always grows left to right. */
  min: number;
  max: number;
  /** Space between coins, in px. */
  gap: number;
  /** Fill for every coin after the first. Paper on green, green on paper. */
  fill?: string;
  className?: string;
};

// The one graphic device: circles growing left to right, one lemon seed coin first.
// Lemon is used on dark surfaces only (CLAUDE.md section 4).
export function CoinLadder({
  count,
  min,
  max,
  gap,
  fill = "var(--paper)",
  className,
}: Props) {
  const diameters = Array.from({ length: count }, (_, i) =>
    count === 1 ? min : min + ((max - min) * i) / (count - 1),
  );
  const width = diameters.reduce((sum, d) => sum + d, 0) + gap * (count - 1);

  let x = 0;
  const coins = diameters.map((d, i) => {
    const cx = x + d / 2;
    x += d + gap;
    return (
      <circle
        key={i}
        cx={cx}
        cy={max / 2}
        r={d / 2}
        fill={i === 0 ? "var(--lemon)" : fill}
      />
    );
  });

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${width} ${max}`}
      width={width}
      height={max}
      className={className}
    >
      {coins}
    </svg>
  );
}
