import { Guard } from "@/lib/auth";
import { TopBar } from "@/components/dashboard/TopBar";
import { Gate } from "@/components/ui/Gate";
import { Sidebar } from "@/components/dashboard/Sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Guard role="admin">
    <div className="bg-navy text-white min-h-screen lg:flex">
      <Sidebar nav="admin" />
      <main className="min-w-0 flex-1 p-5 lg:p-8"><TopBar /><Gate>{children}</Gate></main>
    </div>
    </Guard>
  );
}
