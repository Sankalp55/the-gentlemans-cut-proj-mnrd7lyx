import * as React from "react";

export type HeroWavesProps = React.HTMLAttributes<HTMLDivElement>;

/**
 * Minimal, build-safe HeroWaves block.
 * The app expects a named export `HeroWaves` from this path.
 */
export function HeroWaves({ className, ...props }: HeroWavesProps) {
  return <div className={className} {...props} />;
}

export default HeroWaves;
