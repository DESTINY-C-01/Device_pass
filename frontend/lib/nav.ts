import { BadgeCheck, BarChart3, FileText, Bell, Clock, Cpu, LayoutGrid, MonitorSmartphone, PlusCircle, ScanLine, Settings, ShieldCheck, Users, Wrench, type LucideIcon } from "lucide-react";

export interface NavItem { label: string; href: string; icon: LucideIcon }

export const customerNav: NavItem[] = [
  { label: "Overview", href: "/dashboard", icon: LayoutGrid },
  { label: "My Devices", href: "/dashboard/devices", icon: Cpu },
  { label: "Register Device", href: "/dashboard/register", icon: PlusCircle },
  { label: "Repair History", href: "/dashboard/repairs", icon: Wrench },
  { label: "Warranty Tracking", href: "/dashboard/warranty", icon: ShieldCheck },
  { label: "Maintenance Reminders", href: "/dashboard/reminders", icon: Clock },
  { label: "Notifications", href: "/dashboard/notifications", icon: Bell },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];
export const techNav: NavItem[] = [
  { label: "Repairs", href: "/technician", icon: Wrench },
  { label: "QR Scanner", href: "/technician/scanner", icon: ScanLine },
  { label: "Customers", href: "/technician/customers", icon: Users },
];
export const adminNav: NavItem[] = [
  { label: "Overview", href: "/admin", icon: BarChart3 },
  { label: "Verification & Users", href: "/admin/verification", icon: BadgeCheck },
  { label: "Monitoring", href: "/admin/monitoring", icon: MonitorSmartphone },
  { label: "Reports & Analytics", href: "/admin/reports", icon: FileText },
];
