"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useRole } from "@/context/role-context";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  LayoutDashboard,
  CalendarDays,
  Pill,
  AlertTriangle,
  BarChart3,
  ArrowLeftRight,
  Menu,
  Activity,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/staff/dashboard", icon: LayoutDashboard },
  { label: "Scheduling", href: "/staff/scheduling", icon: CalendarDays },
  { label: "Medications", href: "/staff/medications", icon: Pill },
  { label: "Triage", href: "/staff/triage", icon: AlertTriangle },
  { label: "Reports", href: "/staff/reports", icon: BarChart3 },
];

function SidebarContent({ pathname }: { pathname: string }) {
  const router = useRouter();
  const { setRole } = useRole();

  const handleSwitch = () => {
    setRole("patient");
    router.push("/patient/dashboard");
  };

  return (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-6">
        <div className="flex size-8 items-center justify-center rounded-lg bg-teal-500">
          <Activity className="size-4 text-white" />
        </div>
        <span className="text-lg font-semibold text-white">
          Code <span className="text-teal-400">Cure</span>
        </span>
      </div>

      <Separator className="bg-slate-700/50" />

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-teal-500/15 text-teal-400"
                  : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
              }`}
            >
              <Icon className="size-[18px]" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Switch role */}
      <div className="p-3">
        <Separator className="mb-3 bg-slate-700/50" />
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
          onClick={handleSwitch}
        >
          <ArrowLeftRight className="size-[18px]" />
          <span>Switch to Patient</span>
        </Button>
      </div>
    </div>
  );
}

export default function StaffLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-slate-800 bg-slate-900 lg:block">
        <SidebarContent pathname={pathname} />
      </aside>

      {/* Mobile header + sheet */}
      <div className="flex flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon">
                  <Menu className="size-5" />
                </Button>
              }
            />
            <SheetContent side="left" className="w-64 bg-slate-900 p-0">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div onClick={() => setSheetOpen(false)}>
                <SidebarContent pathname={pathname} />
              </div>
            </SheetContent>
          </Sheet>
          <div className="flex items-center gap-2">
            <div className="flex size-7 items-center justify-center rounded-md bg-teal-500">
              <Activity className="size-3.5 text-white" />
            </div>
            <span className="font-semibold text-slate-900">
              Code <span className="text-teal-600">Cure</span>
            </span>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 bg-slate-50 p-6">{children}</main>
      </div>
    </div>
  );
}
