"use client";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="grid min-h-screen place-items-center p-5 text-center">
      <div><h1 className="text-xl font-bold">Something went wrong</h1><p className="mb-6 mt-1 text-navy/60 dark:text-slate-400">Please try again.</p><button onClick={reset} className="rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white active:scale-95">Retry</button></div>
    </main>
  );
}
