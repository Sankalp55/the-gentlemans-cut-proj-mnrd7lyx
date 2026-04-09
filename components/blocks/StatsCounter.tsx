"use client";

import * as React from "react";

export type Stat = {
  label: string;
  value: string | number;
  /** Optional suffix displayed after the value (e.g. " min") */
  suffix?: string;
};

export type StatsCounterProps = {
  stats: Stat[];
  className?: string;
};

export function StatsCounter({ stats, className }: StatsCounterProps) {
  return (
    <div className={className}>
      {stats.map((s) => (
        <div key={s.label}>
          <div>
            {s.value}
            {s.suffix ?? ""}
          </div>
          <div>{s.label}</div>
        </div>
      ))}
    </div>
  );
}

export default StatsCounter;
