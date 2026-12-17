"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export type MoodMotion = "tide" | "ripple" | "rain";

export interface MoodPillProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  title: string;
  subtitle: string;
  /** Two colours the dots blend between, left to right. */
  colors?: [string, string];
  mood?: MoodMotion;
  playing?: boolean;
  speed?: number;
}

/** How big (0..1) the dot at x, y is at time t. */
const FIELD: Record<MoodMotion, (x: number, y: number, t: number, w: number, h: number) => number> = {
  tide: (x, y, t) => 0.5 + 0.5 * Math.sin(x * 0.045 + Math.sin(y * 0.09 + t * 0.7) * 1.8 - t * 1.6),
  ripple: (x, y, t, w, h) => 0.5 + 0.5 * Math.sin(Math.hypot(x - w * 0.82, y - h / 2) * 0.16 - t * 4),
  // Each column falls at its own offset, with a short tail above the drop.
  rain: (x, y, t, _w, h) => {
    const offset = Math.abs(Math.sin(x * 12.9898) * 43758.5453) % 1;
    const head = ((t * 0.7 + offset) % 1) * h * 1.6;
    const tail = head - y;
    return tail >= 0 && tail < h ? 1 - tail / h : 0.2;
  },
};

const GAP = 7;

export function MoodPill({
  title,
  subtitle,
  colors = ["#0ea5e9", "#6366f1"],
  mood = "tide",
  playing = false,
  speed = 1,
  className,
  ...props
}: MoodPillProps) {
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const time = React.useRef(1.7);
  const inView = useInView(canvas);
  const reduced = useReducedMotion();
  const moving = playing && inView && !reduced;
  const [from, to] = colors;

  React.useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    let raf = 0;
    let last = 0;

    const draw = () => {
      const { clientWidth: w, clientHeight: h } = el;
      const dpr = window.devicePixelRatio || 1;
      if (el.width !== Math.round(w * dpr)) {
        el.width = Math.round(w * dpr);
        el.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const gradient = ctx.createLinearGradient(0, 0, w, 0);
      gradient.addColorStop(0, from);
      gradient.addColorStop(1, to);
      ctx.fillStyle = gradient;
      ctx.beginPath();
      for (let x = GAP / 2; x < w; x += GAP) {
        for (let y = GAP / 2; y < h; y += GAP) {
          // Dots shrink toward the text side, and rest smaller when paused.
          const r = (0.5 + FIELD[mood](x, y, time.current, w, h) ** 2 * 3) * (x / w) * (playing ? 1 : 0.65);
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, Math.PI * 2);
        }
      }
      ctx.fill();
    };

    const loop = (now: number) => {
      if (last) time.current += ((now - last) / 1000) * speed;
      last = now;
      draw();
      raf = requestAnimationFrame(loop);
    };

    const resize = new ResizeObserver(draw);
    resize.observe(el);
    if (moving) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
    };
  }, [moving, playing, mood, from, to, speed]);

  return (
    <motion.button
      type="button"
      aria-pressed={playing}
      whileHover={reduced ? undefined : { y: -2 }}
      whileTap={reduced ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className={cn(
        "mood-pill",
        className,
      )}
      {...(props as React.ComponentProps<typeof motion.button>)}
    >
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-y-0 right-0 h-full w-3/5" />
      <span aria-hidden className="mood-pill-play">
        {playing ? <Pause className="mood-pill-icon" /> : <Play className="mood-pill-icon mood-pill-icon-play" />}
      </span>
      <span className="mood-pill-label">
        <span className="mood-pill-title">{title}</span>
        <span className="mood-pill-subtitle">
          <span className="truncate">{subtitle}</span>
          <span aria-hidden className="mood-pill-bars">
            {[0.5, 0.7, 0.6].map((duration, i) => (
              <motion.span
                key={i}
                className="mood-pill-bar"
                animate={{ scaleY: moving ? [0.25, 1, 0.45, 0.8, 0.25] : 0.25 }}
                transition={moving ? { duration: duration * 2, repeat: Infinity, delay: i * 0.12 } : { duration: 0.2 }}
              />
            ))}
          </span>
        </span>
      </span>
    </motion.button>
  );
}

