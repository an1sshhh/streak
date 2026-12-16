import type { CSSProperties } from "react";

import { cn } from "@/lib/cn";

/* ------------------------------------------------------------------------
   Chain: the signature clasp chain (spec 7.1). Interlocking SVG links with a
   real over/under weave. Server-safe, pure SVG. Link state is expressed as
   data attributes; the CSS in globals.css (.chain, .chain-unit, .chain-over,
   .chain-halo, .chain-link, data-state / data-today / data-hero-slot) turns
   them into stroke colour and dash pattern, so :has() rules can flip a link
   in the same frame as a tap without any React state.
   ------------------------------------------------------------------------ */

export type ChainLinkState = "closed" | "open" | "broken" | "idle";

export type ChainLink = {
  key: string;
  state: ChainLinkState;
  /** Tooltip, e.g. "Tue, 16 Dec, done". */
  title?: string;
  /** Follows the enclosing .habit-plate's CheckButton via :has. */
  today?: boolean;
  /** Follows .habit-plate[data-slot=n] on the dashboard via :has. */
  heroSlot?: number;
  /** Per-link accent (hero), e.g. palette(color).vars. */
  accentClass?: string;
  /** Text under the link (weekday initial). */
  label?: string;
  strongLabel?: boolean;
};

type ChainProps = {
  links: ChainLink[];
  size: "sm" | "md" | "lg";
  /** aria-label, e.g. "Last 7 days: 5 of 7 done". */
  label: string;
  /** Colour the over/under gaps are cut with (default plate). */
  halo?: "plate" | "canvas";
  /** Hero only: draw-in on first paint. */
  animateIn?: boolean;
  /** Hero only: every habit done, so a one-shot glint runs along the links. */
  complete?: boolean;
  className?: string;
  /** Pure ornament (auth marks, 404, skeletons): hidden from assistive tech. */
  decorative?: boolean;
};

/** 24 keeps neighbouring arcs crossing at ~77deg, so the weave reads cleanly. */
const PITCH = 24;
/** 30x16 stadium, starting top-left of the top straight. */
const LINK_D = "M8 0H22A8 8 0 0 1 22 16H8A8 8 0 0 1 8 0Z";
const SCALE = { sm: 0.9, md: 1.6, lg: 2.2 } as const;

export function Chain({
  links,
  size,
  label,
  halo = "plate",
  animateIn,
  complete,
  className,
  decorative,
}: ChainProps) {
  const n = Math.max(1, links.length);
  const hasLabels = links.some((link) => link.label);
  const vbW = (n - 1) * PITCH + 40;
  const vbH = hasLabels ? 44 : 26;

  const unit = (link: ChainLink, i: number, over: boolean) => (
    <g
      key={over ? `${link.key}:over` : link.key}
      transform={`translate(${i * PITCH} 0)`}
      className={cn(over ? "chain-over" : "chain-unit", link.accentClass)}
      data-state={link.state}
      data-today={link.today ? "" : undefined}
      data-hero-slot={link.heroSlot}
      style={{ "--i": i } as CSSProperties}
    >
      <g transform={link.state === "broken" && size !== "sm" ? "rotate(4 15 8)" : undefined}>
        <path d={LINK_D} pathLength={100} className="chain-halo" />
        <path d={LINK_D} pathLength={100} className="chain-link">
          {!over && link.title ? <title>{link.title}</title> : null}
        </path>
      </g>
    </g>
  );

  const indexed = links.map((link, i) => [link, i] as const);

  return (
    <svg
      viewBox={`-5 -5 ${vbW} ${vbH}`}
      preserveAspectRatio="xMinYMid meet"
      width={vbW * SCALE[size]}
      height={vbH * SCALE[size]}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
      data-halo={halo}
      data-animate={animateIn ? "" : undefined}
      data-complete={complete ? "" : undefined}
      className={cn("chain h-auto max-w-full", className)}
    >
      {indexed
        .filter(([, i]) => i % 2 === 0)
        .map(([link, i]) => unit(link, i, false))}
      {indexed
        .filter(([, i]) => i % 2 === 1)
        .map(([link, i]) => unit(link, i, false))}
      {n > 1 &&
        indexed
          .filter(([, i]) => i % 2 === 0)
          .map(([link, i]) => unit(link, i, true))}
      {hasLabels &&
        links.map((link, i) => (
          <text
            key={`${link.key}:t`}
            x={i * PITCH + 15}
            y={35}
            textAnchor="middle"
            className={cn(
              "chain-label",
              link.strongLabel ? "fill-ink" : "fill-ink-soft",
            )}
            style={link.strongLabel ? { fontWeight: 700 } : undefined}
          >
            {link.label}
          </text>
        ))}
    </svg>
  );
}

