import * as React from "react";

export type SparklesCoreProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Optional background color */
  background?: string;
  /** Optional min size (kept for API compatibility) */
  minSize?: number;
  /** Optional max size (kept for API compatibility) */
  maxSize?: number;
  /** Optional particle density (kept for API compatibility) */
  particleDensity?: number;
  /** Optional particle color (kept for API compatibility) */
  particleColor?: string;
};

/**
 * Lightweight, build-safe placeholder for a sparkles background.
 * Some templates expect `SparklesCore` to be exported from this module.
 */
export function SparklesCore({
  background,
  style,
  className,
  ...props
}: SparklesCoreProps) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        background: background ?? "transparent",
        ...style,
      }}
      {...props}
    />
  );
}

export default SparklesCore;
