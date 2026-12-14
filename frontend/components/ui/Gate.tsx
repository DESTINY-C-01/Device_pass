"use client";

import type { ReactNode } from "react";
import { useApp } from "@/lib/store";

/** Shows skeletons until client-side data has hydrated. */
export function Gate({ children }: { children: ReactNode }) {
  const { ready } = useApp();
  if (ready) return <>{children}</>;
  return (
    <div className="mx-auto max-w-6xl space-y-4" aria-busy="true">
      <div className="h-8 w-48 animate-pulse rounded-lg bg-navy/10" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => <div key={i} className="h-28 animate-pulse rounded-2xl bg-navy/10" />)}
      </div>
      <div className="h-56 animate-pulse rounded-2xl bg-navy/10" />
    </div>
  );
}
