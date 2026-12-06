import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import runnerA from "@/assets/cutouts/runner-a.webp";
import runnerB from "@/assets/cutouts/runner-b.webp";

type Spark = {
  /** Direction: 0° = straight up, negative = left, positive = right. */
  rot: number;
  /** How far it flies from the burst origin, in px. */
  dist: number;
  /** Size in px. */
  s: number;
  tone: "accent" | "white" | "headlight";
  /** Dots are the logo's dot. Dashes are lane markings. */
  shape: "dot" | "dash";
  /** Small extra delay so the burst comes in two waves, in ms. */
  lag?: number;
};

const TONE: Record<Spark["tone"], string> = {
  accent: "var(--color-accent)",
  white: "#ffffff",
  headlight: "var(--color-headlight)",
};
const TONES: Spark["tone"][] = ["accent", "white", "headlight"];

/** Upper arc only (−120° … +120°), so nothing flies down across the body. */
const SPARKS: Spark[] = [
  ...[-120, -84, -48, -14, 18, 52, 88, 120].map((rot, i) => ({
    rot,
    dist: 62 + (i % 3) * 8,
    s: 12 + (i % 2) * 4,
    tone: TONES[i % 3],
    shape: "dot" as const,
  })),
  ...[-102, -66, -32, 2, 34, 70, 104].map((rot, i) => ({
    rot,
    dist: 92 + (i % 2) * 12,
    s: 14,
    tone: TONES[(i + 1) % 3],
    shape: "dash" as const,
    lag: 60,
  })),
];

/**
 * "Dot burst": the GymYard firecracker reworked as the Taxiyaa logo dot plus
 * lane-dash streaks. It is timed to the 1.6 s `.motion-jump` cycle. Decorative
 * only, and hidden under reduced motion.
 */
export function DotBurst({ scale = 1, top = "22%" }: { scale?: number; top?: string }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute left-1/2 z-10 h-0 w-0"
      style={{ top, transform: scale === 1 ? undefined : `scale(${scale})` }}
    >
      <span className="burst-flash absolute left-0 top-0 h-16 w-16 rounded-full" />
      {SPARKS.map((p, i) => (
        <span
          key={i}
          className="burst-spark absolute left-0 top-0"
          style={
            {
              width: p.shape === "dash" ? 4 : p.s,
              height: p.s,
              "--rot": `${p.rot}deg`,
              "--dist": `${p.dist}px`,
              "--lag": `${p.lag ?? 0}ms`,
              filter: `drop-shadow(0 0 4px ${TONE[p.tone]})`,
            } as CSSProperties
          }
        >
          <span className="block h-full w-full rounded-full" style={{ background: TONE[p.tone] }} />
        </span>
      ))}
    </span>
  );
}

/** The logo's yellow dot with a soft "ping" ring: the signature device (THEME §4). */
export function PingDot({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`relative inline-flex h-2 w-2 shrink-0 ${className}`}>
      <span className="dot-ping absolute inset-0 rounded-full bg-accent" />
      <span className="relative h-2 w-2 rounded-full bg-accent" />
    </span>
  );
}

type FrameLoopProps = {
  /** First frame; also the static image under reduced motion. */
  a: StaticImageData;
  /** Second frame, same scale as `a` (cut from the same canvas height). */
  b: StaticImageData;
  anchor?: "bottom-center" | "bottom-left";
  /** One full A→B cycle. */
  duration?: string;
  sizes?: string;
  alt?: string;
  className?: string;
};

/**
 * Two-frame mascot animation (GymYard FrameLoop). The frames are stacked and
 * swapped with a stepped opacity keyframe: no JS and no layout shift.
 */
export function FrameLoop({ a, b, anchor = "bottom-center", duration = "1s", sizes = "240px", alt = "", className = "" }: FrameLoopProps) {
  const widthPct = (b.width / a.width) * 100;
  const pos = anchor === "bottom-left" ? "left-0" : "left-1/2 -translate-x-1/2";
  return (
    <div className={`relative ${className}`} style={{ "--frame-dur": duration } as CSSProperties}>
      <Image src={a} alt={alt} sizes={sizes} className="frame-a block h-auto w-full" />
      <Image src={b} alt="" aria-hidden sizes={sizes} className={`frame-b absolute bottom-0 h-auto max-w-none ${pos}`} style={{ width: `${widthPct}%` }} />
    </div>
  );
}

/**
 * Road runner (THEME §7 row 2): the mascot drives a little white cab along a
 * lane-dash progress bar at the bottom of the screen as the page scrolls.
 * There are two frames (a small bounce) plus a bob. It is hidden on phones,
 * under reduced motion and without scroll timelines.
 */
export function RoadRunner() {
  return (
    <div aria-hidden className="run-track pointer-events-none fixed inset-x-0 bottom-0 z-30">
      <div className="max-md:hidden">
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink/85 to-transparent" />
        <div className="run-progress absolute bottom-[2px] left-2 w-16">
          <div className="motion-run-bob drop-shadow-[0_4px_8px_rgb(0_0_0/0.5)]">
            <FrameLoop a={runnerA} b={runnerB} duration="0.36s" sizes="64px" />
          </div>
        </div>
        <div className="lane-dash h-[3px] w-full opacity-40">
          <div className="run-fill h-full w-full bg-accent" />
        </div>
      </div>
    </div>
  );
}
