"use client";

import * as React from "react";

type WavyBackgroundProps = React.PropsWithChildren<{
  className?: string;
}>;

/**
 * Build-safe fallback implementation.
 * The original version depended on `simplex-noise`, which isn't installed.
 * This component keeps the same public surface (children + className) and
 * renders a lightweight animated gradient background.
 */
export function WavyBackground({ children, className }: WavyBackgroundProps) {
  return (
    <div className={"relative overflow-hidden " + (className ?? "")}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(60% 60% at 20% 20%, rgba(59,130,246,0.35), transparent 60%), radial-gradient(60% 60% at 80% 30%, rgba(168,85,247,0.30), transparent 60%), radial-gradient(60% 60% at 50% 80%, rgba(34,197,94,0.22), transparent 60%)",
          filter: "blur(24px)",
          transform: "translate3d(0,0,0)",
          animation: "wavy-bg-float 10s ease-in-out infinite",
        }}
      />

      <div className="relative">{children}</div>

      <style jsx>{`
        @keyframes wavy-bg-float {
          0% {
            transform: translate3d(0px, 0px, 0) scale(1);
          }
          50% {
            transform: translate3d(-12px, 10px, 0) scale(1.03);
          }
          100% {
            transform: translate3d(0px, 0px, 0) scale(1);
          }
        }
      `}</style>
    </div>
  );
}

export default WavyBackground;
