import type { CSSProperties } from "react";

type Props = {
  done: number;
  total: number;
};

export function ProgressRing({ done, total }: Props) {
  const percent = total > 0 ? done / total : 0;
  const radius = 52;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="relative grid size-28 shrink-0 place-items-center sm:size-36">
      <svg viewBox="0 0 120 120" className="absolute inset-0 size-full -rotate-90">
        <defs>
          <linearGradient id="progress-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="55%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#fb7185" />
          </linearGradient>
        </defs>
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          strokeWidth="9"
          className="stroke-ink/[0.08] dark:stroke-white/10"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          stroke="url(#progress-gradient)"
          strokeDasharray={circumference}
          className="animate-ring transition-[stroke-dashoffset] duration-700 ease-out"
          style={
            {
              "--ring-from": circumference,
              "--ring-to": circumference * (1 - percent),
            } as CSSProperties
          }
        />
      </svg>

      <div className="relative text-center">
        <div className="text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
          {done}
          <span className="text-base font-medium text-ink-soft sm:text-lg">
            /{total}
          </span>
        </div>
        <div className="mt-0.5 text-[10px] font-medium tracking-widest text-ink-soft uppercase">
          done today
        </div>
      </div>
    </div>
  );
}
