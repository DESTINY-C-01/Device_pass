import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center p-5 text-center">
      <div><p className="text-6xl font-extrabold text-brand dark:text-brand-light">404</p><h1 className="mt-2 text-xl font-bold">Page not found</h1><p className="mb-6 mt-1 text-navy/60 dark:text-slate-400">That page doesn't exist or was moved.</p><ButtonLink href="/">Back home</ButtonLink></div>
    </main>
  );
}
