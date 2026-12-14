import { Guard } from "@/lib/auth";
import { PendingBanner } from "@/components/dashboard/PendingBanner";
import { TopBar } from "@/components/dashboard/TopBar";
import { Gate } from "@/components/ui/Gate";
import { Sidebar } from "@/components/dashboard/Sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Guard role="technician">
    <div className=" min-h-screen lg:flex">
      <Sidebar nav="technician" />
      <main className="min-w-0 flex-1 p-5 lg:p-8"><TopBar /><PendingBanner /><Gate>{children}</Gate></main>
    </div>
    </Guard>
  );
}
