import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type Props = {
  label: string;
  value: ReactNode;
  hint?: string;
  /** Unit after the numeral on the same baseline, e.g. "days" or "%". */
  unit?: string;
  /** Legacy; accepted and ignored. */
  icon?: ReactNode;
  /** Legacy; accepted and ignored. */
  delay?: number;
};

/**
 * One ledger cell. No border of its own: put it inside
 * `.ledger grid grid-cols-2` (or `sm:grid-cols-4`) and the seams come from
 * the parent's 1px gaps.
 */
export function StatTile({ label, value, hint, unit }: Props) {
  const isZero = typeof value === "number" && value === 0;

  return (
    <div className="flex flex-col gap-1.5 p-4 sm:p-5">
      <div
        className={cn(
          "flex items-baseline",
          unit === "%" ? "gap-0.5" : "gap-1.5",
        )}
      >
        <span
          className={cn(
            "type-num-m tabular-nums",
            isZero ? "text-ink-soft" : "text-ink",
          )}
        >
          {value}
        </span>
        {unit && (
          <span className="text-[15px] font-medium text-ink-soft">{unit}</span>
        )}
      </div>
      <p className="type-label">{label}</p>
      {hint && (
        <p className="text-[13px] leading-[1.45] text-ink-soft">{hint}</p>
      )}
    </div>
  );
}
