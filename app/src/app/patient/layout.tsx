"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useRole } from "@/context/role-context";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
  Video,
  FileHeart,
  ArrowLeftRight,
  Menu,
  Activity,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/patient/dashboard", icon: LayoutDashboard },
  { label: "Appointments", href: "/patient/appointments", icon: CalendarDays },
  { label: "Medications", href: "/patient/medications", icon: Pill },
  { label: "Telehealth", href: "/patient/telehealth", icon: Video },
  {
    label: "Health Summary",
    href: "/patient/reports",
    icon: FileHeart,
  },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default function PatientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { setRole, currentPatient } = useRole();
  const [sheetOpen, setSheetOpen] = useState(false);

  const handleSwitch = () => {
    setRole("staff");
    router.push("/staff/dashboard");
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      {/* Top navigation bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          {/* Left: Logo + hamburger */}
          <div className="flex items-center gap-3">
            {/* Mobile hamburger */}
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger
                render={
                  <Button variant="ghost" size="icon" className="lg:hidden">
                    <Menu className="size-5" />
                  </Button>
                }
              />
              <SheetContent side="left" className="w-72 p-0">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="flex flex-col p-4">
                  <div className="mb-4 flex items-center gap-2.5">
                    <div className="flex size-8 items-center justify-center rounded-lg bg-teal-500">
                      <Activity className="size-4 text-white" />
                    </div>
                    <span className="text-lg font-semibold text-slate-900">
                      Code <span className="text-teal-600">Cure</span>
                    </span>
                  </div>
                  <Separator className="mb-4" />
                  <nav className="space-y-1">
                    {navItems.map((item) => {
                      const isActive = pathname === item.href;
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setSheetOpen(false)}
                          className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                            isActive
                              ? "bg-teal-50 text-teal-700"
                              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                          }`}
                        >
                          <Icon className="size-[18px]" />
                          <span>{item.label}</span>
                        </Link>
                      );
                    })}
                  </nav>
                  <Separator className="my-4" />
                  <Button
                    variant="ghost"
                    className="justify-start gap-3 text-slate-600"
                    onClick={() => {
                      setSheetOpen(false);
                      handleSwitch();
                    }}
                  >
                    <ArrowLeftRight className="size-[18px]" />
                    <span>Switch to Staff</span>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>

            {/* Logo */}
            <Link href="/patient/dashboard" className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-lg bg-teal-500">
                <Activity className="size-4 text-white" />
              </div>
              <span className="text-lg font-semibold text-slate-900">
                Code <span className="text-teal-600">Cure</span>
              </span>
            </Link>
          </div>

          {/* Center: Desktop nav links */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-teal-50 text-teal-700"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <Icon className="size-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right: User info + switch */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              className="hidden gap-2 text-slate-500 hover:text-slate-700 sm:flex"
              onClick={handleSwitch}
            >
              <ArrowLeftRight className="size-4" />
              <span className="hidden md:inline">Switch to Staff</span>
            </Button>

            <Separator orientation="vertical" className="hidden h-6 sm:block" />

            <div className="flex items-center gap-2.5">
              <Avatar size="default">
                <AvatarFallback className="bg-teal-100 text-xs font-medium text-teal-700">
                  {getInitials(currentPatient.name)}
                </AvatarFallback>
              </Avatar>
              <div className="hidden flex-col sm:flex">
                <span className="text-sm font-medium text-slate-900">
                  {currentPatient.name}
                </span>
                <span className="text-xs text-slate-500">
                  {currentPatient.id}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        {children}
      </main>
    </div>
  );
}
