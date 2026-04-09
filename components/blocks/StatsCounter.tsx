import * as React from "react";

export type Stat = {
  label: string;
  value: string | number;
  /** Optional suffix displayed after the value (e.g. %, +) */
  suffix?: string;
};

export type StatsCounterProps = {
  stats: Stat[];
  className?: string;
};

export function StatsCounter({ stats, className }: StatsCounterProps) {
  return (
    <div className={className}>
      <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, idx) => (
          <div key={idx} className="rounded-xl border border-neutral-200/60 bg-white/60 p-5 dark:border-neutral-800/60 dark:bg-neutral-950/40">
            <dt className="text-sm text-neutral-600 dark:text-neutral-400">{s.label}</dt>
            <dd className="mt-2 text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
              {s.value}
              {s.suffix ?? ""}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default StatsCounter;
