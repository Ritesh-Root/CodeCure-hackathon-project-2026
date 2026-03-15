"use client";

import { useRouter } from "next/navigation";
import { useRole } from "@/context/role-context";
import { Card, CardContent } from "@/components/ui/card";
import {
  Stethoscope,
  HeartPulse,
  ArrowRight,
  Shield,
  Activity,
} from "lucide-react";

export default function Home() {
  const router = useRouter();
  const { setRole } = useRole();

  const handleSelect = (role: "staff" | "patient") => {
    setRole(role);
    router.push(role === "staff" ? "/staff/dashboard" : "/patient/dashboard");
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-950">
      {/* Background gradient effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-0 h-[500px] w-[500px] rounded-full bg-teal-500/10 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-teal-600/8 blur-[100px]" />
        <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-400/5 blur-[80px]" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-6 py-16">
        {/* Hero section */}
        <div className="mb-16 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-500/20 bg-teal-500/10 px-4 py-1.5 text-sm text-teal-400">
            <Activity className="size-4" />
            <span>Healthcare Management Platform</span>
          </div>

          <h1 className="mb-4 text-5xl font-bold tracking-tight text-white sm:text-6xl">
            Code{" "}
            <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">
              Cure
            </span>
          </h1>

          <p className="mx-auto max-w-lg text-lg text-slate-400">
            Streamlined healthcare management for medical professionals and
            patients. Select your portal to get started.
          </p>
        </div>

        {/* Portal cards */}
        <div className="grid gap-6 sm:grid-cols-2">
          {/* Staff Portal */}
          <Card
            className="group cursor-pointer border-slate-800 bg-slate-900/80 backdrop-blur-sm transition-all duration-300 hover:border-teal-500/50 hover:bg-slate-900 hover:shadow-xl hover:shadow-teal-500/5"
            onClick={() => handleSelect("staff")}
          >
            <CardContent className="p-8">
              <div className="mb-6 flex size-14 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400 transition-colors group-hover:bg-teal-500/20">
                <Stethoscope className="size-7" />
              </div>

              <h2 className="mb-2 text-xl font-semibold text-white">
                Staff Portal
              </h2>
              <p className="mb-6 text-sm leading-relaxed text-slate-400">
                Access patient records, manage scheduling, handle medications,
                triage cases, and generate reports. Full clinical dashboard for
                healthcare professionals.
              </p>

              <div className="flex items-center gap-2 text-sm font-medium text-teal-400 transition-colors group-hover:text-teal-300">
                <span>Enter Staff Portal</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </div>
            </CardContent>
          </Card>

          {/* Patient Portal */}
          <Card
            className="group cursor-pointer border-slate-800 bg-slate-900/80 backdrop-blur-sm transition-all duration-300 hover:border-teal-500/50 hover:bg-slate-900 hover:shadow-xl hover:shadow-teal-500/5"
            onClick={() => handleSelect("patient")}
          >
            <CardContent className="p-8">
              <div className="mb-6 flex size-14 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400 transition-colors group-hover:bg-teal-500/20">
                <HeartPulse className="size-7" />
              </div>

              <h2 className="mb-2 text-xl font-semibold text-white">
                Patient Portal
              </h2>
              <p className="mb-6 text-sm leading-relaxed text-slate-400">
                View your appointments, manage medications, access telehealth
                consultations, and review your complete health summary in one
                place.
              </p>

              <div className="flex items-center gap-2 text-sm font-medium text-teal-400 transition-colors group-hover:text-teal-300">
                <span>Enter Patient Portal</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="mt-12 flex items-center justify-center gap-2 text-sm text-slate-600">
          <Shield className="size-4" />
          <span>HIPAA Compliant &middot; Secure &middot; Encrypted</span>
        </div>
      </div>
    </div>
  );
}
