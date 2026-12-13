import type { ReactNode } from "react";

type Props = {
  label: string;
  value: ReactNode;
  hint?: string;
  icon?: ReactNode;
  /** Stagger the entrance animation (milliseconds). */
  delay?: number;
};

export function StatTile({ label, value, hint, icon, delay = 0 }: Props) {
  return (
    <div
      className="surface animate-rise flex flex-col gap-1 p-4 transition-shadow hover:shadow-md hover:shadow-black/[0.05]"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-1.5 text-[11px] font-medium tracking-wide text-ink-soft uppercase">
        {icon}
        {label}
      </div>
      <div className="text-xl font-semibold tracking-tight tabular-nums sm:text-2xl">
        {value}
      </div>
      {hint && <div className="text-[11px] text-ink-soft/80">{hint}</div>}
    </div>
  );
}
