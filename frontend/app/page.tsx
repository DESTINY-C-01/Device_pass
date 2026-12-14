import { DeviceCard } from "@/components/device/DeviceCard";
import { Hero } from "@/components/landing/Hero";
import { Navbar } from "@/components/landing/Navbar";
import { Preview } from "@/components/landing/Preview";
import { Sections } from "@/components/landing/Sections";
import { Reveal } from "@/components/ui/Reveal";
import { seedDevices } from "@/lib/data";
import type { Device } from "@/lib/types";

const statuses = ["active", "under-repair", "warranty-expiring", "active"] as const;
const showcase: Device[] = seedDevices.map((d, i) => ({ ...d, status: statuses[i] }));

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Preview />
        <section className="mx-auto max-w-6xl px-5 py-16">
          <Reveal><h2 className="text-3xl font-extrabold tracking-tight">Your devices, always at hand</h2></Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {showcase.map((d, i) => <Reveal key={d.id} delay={i * 0.08}><DeviceCard device={d} /></Reveal>)}
          </div>
        </section>
        <Sections />
      </main>
    </>
  );
}
