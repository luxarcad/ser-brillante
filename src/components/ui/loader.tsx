"use client";

import { motion, useReducedMotion } from "motion/react";
import type { HTMLAttributes } from "react";

interface LoaderProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: { ring: "size-20", title: "text-sm", subtitle: "text-xs" },
  md: { ring: "size-32", title: "text-base", subtitle: "text-sm" },
  lg: { ring: "size-40", title: "text-lg", subtitle: "text-base" },
};

const rings = [
  { gradient: "from 0deg, transparent, currentColor 90deg, transparent 180deg", mask: "transparent 35%, black 37%, black 39%, transparent 41%", opacity: 0.8, seconds: 3, rotation: 360 },
  { gradient: "from 0deg, transparent, currentColor 120deg, transparent 360deg", mask: "transparent 42%, black 44%, black 48%, transparent 50%", opacity: 0.9, seconds: 2.5, rotation: 360 },
  { gradient: "from 180deg, transparent, currentColor 45deg, transparent 90deg", mask: "transparent 52%, black 54%, black 56%, transparent 58%", opacity: 0.35, seconds: 4, rotation: -360 },
  { gradient: "from 270deg, transparent, currentColor 20deg, transparent 40deg", mask: "transparent 61%, black 62%, black 63%, transparent 64%", opacity: 0.5, seconds: 3.5, rotation: 360 },
];

export default function Loader({
  title = "Cargando…",
  subtitle,
  size = "md",
  className = "",
  ...props
}: LoaderProps) {
  const reduced = useReducedMotion();
  const config = sizes[size];
  return (
    <div role="status" className={`flex flex-col items-center justify-center gap-3 p-4 ${className}`} {...props}>
      <motion.div
        aria-hidden="true"
        className={`relative ${config.ring}`}
        animate={{ scale: reduced ? 1 : [1, 1.02, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        {rings.map((ring) => {
          const mask = `radial-gradient(circle at 50% 50%, ${ring.mask})`;
          return (
            <motion.div
              key={ring.mask}
              className="absolute inset-0 rounded-full"
              animate={{ rotate: reduced ? 0 : [0, ring.rotation] }}
              transition={{ duration: ring.seconds, repeat: Infinity, ease: "linear" }}
              style={{ background: `conic-gradient(${ring.gradient})`, mask, WebkitMask: mask, opacity: ring.opacity }}
            />
          );
        })}
      </motion.div>
      <div className="space-y-1 text-center">
        <p className={`font-medium ${config.title}`}>{title}</p>
        {subtitle && <p className={config.subtitle}>{subtitle}</p>}
      </div>
    </div>
  );
}
