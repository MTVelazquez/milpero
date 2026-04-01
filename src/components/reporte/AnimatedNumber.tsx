interface Props {
  value: number;
  progress?: number;
  startAt?: number;
  endAt?: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}

/**
 * Renders the final numeric value directly — no scroll-driven animation.
 */
export function AnimatedNumber({
  value,
  decimals = 0,
  suffix = '',
  className,
}: Props) {
  return (
    <span className={className}>
      {value.toFixed(decimals)}{suffix}
    </span>
  );
}
