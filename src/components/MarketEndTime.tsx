import { formatMarketEndLines } from '@/lib/marketEnd';

export interface MarketEndTimeProps {
  /** Unix seconds. */
  tsSec: number;
  /** Optional label, e.g. "Ends". */
  prefix?: string;
  className?: string;
}

/**
 * A market close is an exact instant: show UTC first, the viewer's local
 * time below it (to the second, matching the UTC rule ). "Same as UTC" when
 * the viewer is in UTC.
 */
export function MarketEndTime({ tsSec, prefix, className = '' }: MarketEndTimeProps) {
  const lines = formatMarketEndLines(tsSec);
  if (!lines) return <span className={className}>No end date</span>;
  return (
    <span className={`inline-flex flex-col leading-tight ${className}`}>
      <span>{prefix ? `${prefix} ` : ''}{lines.utc}</span>
      <span className="text-[0.9em] opacity-70">
        {lines.sameAsUtc ? 'Same as UTC' : `Local ${lines.local}`}
      </span>
    </span>
  );
}
