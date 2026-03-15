"use client";

import { appointments, patients, doctors, triageCases, medications } from "@/data";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  CalendarDays,
  Users,
  AlertTriangle,
  Activity,
  Clock,
  TrendingUp,
  TrendingDown,
  Pill,
  Video,
  MapPin,
  Stethoscope,
  Heart,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const todayDate = "2026-03-16";

const todayAppointments = appointments.filter(
  (a) => a.date === todayDate && a.status === "scheduled"
);

const upcomingAppointments = appointments
  .filter((a) => a.date >= todayDate && a.status === "scheduled")
  .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time))
  .slice(0, 6);

const activeTriage = triageCases.filter(
  (t) => t.status === "waiting" || t.status === "in-treatment"
);

const criticalTriage = triageCases.filter((t) => t.severity <= 2);

const totalAdherence = medications.reduce((acc, m) => {
  const taken = m.adherenceLog.filter((e) => e.taken).length;
  return acc + (taken / m.adherenceLog.length) * 100;
}, 0) / medications.length;

function getPatientName(patientId: string) {
  return patients.find((p) => p.id === patientId)?.name ?? "Unknown";
}

function getDoctorName(doctorId: string) {
  return doctors.find((d) => d.id === doctorId)?.name ?? "Unknown";
}

function getDoctorAvatar(doctorId: string) {
  return doctors.find((d) => d.id === doctorId)?.avatar ?? "??";
}

function formatTime(time: string) {
  const [h, m] = time.split(":");
  const hour = parseInt(h);
  const ampm = hour >= 12 ? "PM" : "AM";
  const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
  return `${displayHour}:${m} ${ampm}`;
}

function severityColor(severity: number) {
  if (severity === 1) return "bg-red-500 text-white";
  if (severity === 2) return "bg-orange-500 text-white";
  if (severity === 3) return "bg-amber-500 text-white";
  if (severity === 4) return "bg-blue-500 text-white";
  return "bg-slate-400 text-white";
}

function severityLabel(severity: number) {
  if (severity === 1) return "Critical";
  if (severity === 2) return "Urgent";
  if (severity === 3) return "Moderate";
  if (severity === 4) return "Low";
  return "Non-Urgent";
}

export default function StaffDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Staff Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Monday, March 16, 2026 — Overview of hospital operations
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <Card className="p-5 border-slate-200 bg-white hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-teal-600 text-white shadow-lg shadow-teal-500/25">
              <CalendarDays className="h-5 w-5" />
            </div>
            <Badge variant="outline" className="text-[10px] border-emerald-200 bg-emerald-50 text-emerald-700">
              <TrendingUp className="h-3 w-3 mr-1" />
              +12%
            </Badge>
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {todayAppointments.length}
          </div>
          <p className="text-xs text-slate-500 mt-0.5">Today&apos;s Appointments</p>
        </Card>

        <Card className="p-5 border-slate-200 bg-white hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/25">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <Badge variant="outline" className="text-[10px] border-red-200 bg-red-50 text-red-700">
              {criticalTriage.length} critical
            </Badge>
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {activeTriage.length}
          </div>
          <p className="text-xs text-slate-500 mt-0.5">Active ER Cases</p>
        </Card>

        <Card className="p-5 border-slate-200 bg-white hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-lg shadow-violet-500/25">
              <Pill className="h-5 w-5" />
            </div>
            <Badge variant="outline" className="text-[10px] border-violet-200 bg-violet-50 text-violet-700">
              <TrendingUp className="h-3 w-3 mr-1" />
              +5%
            </Badge>
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {Math.round(totalAdherence)}%
          </div>
          <p className="text-xs text-slate-500 mt-0.5">Medication Adherence</p>
        </Card>

        <Card className="p-5 border-slate-200 bg-white hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/25">
              <Users className="h-5 w-5" />
            </div>
            <Badge variant="outline" className="text-[10px] border-blue-200 bg-blue-50 text-blue-700">
              <TrendingDown className="h-3 w-3 mr-1" />
              -1.5%
            </Badge>
          </div>
          <div className="text-2xl font-bold text-slate-900">6.2%</div>
          <p className="text-xs text-slate-500 mt-0.5">No-Show Rate</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Upcoming Appointments */}
        <div className="lg:col-span-2">
          <Card className="border-slate-200 bg-white">
            <div className="flex items-center justify-between p-5 pb-0">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-teal-600" />
                <h2 className="text-lg font-semibold text-slate-900">
                  Upcoming Appointments
                </h2>
              </div>
              <Link href="/staff/scheduling">
                <Button variant="ghost" size="sm" className="text-teal-600 hover:text-teal-700 gap-1">
                  View All <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
            <div className="p-5">
              <div className="space-y-3">
                {upcomingAppointments.map((appt) => (
                  <div
                    key={appt.id}
                    className="flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50/50 p-3.5 hover:bg-slate-50 transition-colors"
                  >
                    <Avatar>
                      <AvatarFallback className="bg-teal-100 text-xs font-medium text-teal-700">
                        {getDoctorAvatar(appt.doctorId)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-slate-900 truncate">
                          {getPatientName(appt.patientId)}
                        </p>
                        <Badge
                          variant="outline"
                          className={`text-[10px] ${
                            appt.type === "telehealth"
                              ? "border-indigo-200 bg-indigo-50 text-indigo-700"
                              : "border-teal-200 bg-teal-50 text-teal-700"
                          }`}
                        >
                          {appt.type === "telehealth" ? (
                            <Video className="h-2.5 w-2.5 mr-0.5" />
                          ) : (
                            <MapPin className="h-2.5 w-2.5 mr-0.5" />
                          )}
                          {appt.type === "telehealth" ? "Virtual" : "In-Person"}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">
                        {getDoctorName(appt.doctorId)} &middot; {appt.notes?.split(".")[0]}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-medium text-slate-700">
                        {formatTime(appt.time)}
                      </p>
                      <p className="text-xs text-slate-400">
                        {new Date(appt.date + "T00:00:00").toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* ER Triage Queue */}
        <div>
          <Card className="border-slate-200 bg-white">
            <div className="flex items-center justify-between p-5 pb-0">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-500" />
                <h2 className="text-lg font-semibold text-slate-900">
                  ER Triage
                </h2>
              </div>
              <Link href="/staff/triage">
                <Button variant="ghost" size="sm" className="text-orange-600 hover:text-orange-700 gap-1">
                  View All <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
            <div className="p-5">
              <div className="space-y-3">
                {activeTriage
                  .sort((a, b) => a.severity - b.severity)
                  .slice(0, 5)
                  .map((tcase) => (
                    <div
                      key={tcase.id}
                      className="rounded-xl border border-slate-100 bg-slate-50/50 p-3.5"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm font-medium text-slate-900">
                          {getPatientName(tcase.patientId)}
                        </p>
                        <Badge className={`text-[10px] ${severityColor(tcase.severity)}`}>
                          {severityLabel(tcase.severity)}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-1 mb-2">
                        {tcase.chiefComplaint}
                      </p>
                      <div className="flex items-center gap-3 text-[11px] text-slate-400">
                        <span className="flex items-center gap-1">
                          <Heart className="h-3 w-3" />
                          {tcase.vitals.heartRate} bpm
                        </span>
                        <span className="flex items-center gap-1">
                          <Activity className="h-3 w-3" />
                          SpO2 {tcase.vitals.oxygenSaturation}%
                        </span>
                        <Badge
                          variant="outline"
                          className={`text-[9px] ml-auto ${
                            tcase.status === "in-treatment"
                              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                              : "border-amber-200 bg-amber-50 text-amber-700"
                          }`}
                        >
                          {tcase.status === "in-treatment" ? "Treating" : "Waiting"}
                        </Badge>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 mt-6">
        {/* Bed Occupancy & Stats */}
        <Card className="p-5 border-slate-200 bg-white">
          <div className="flex items-center gap-2 mb-4">
            <Stethoscope className="h-5 w-5 text-violet-600" />
            <h2 className="text-lg font-semibold text-slate-900">
              Hospital Overview
            </h2>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm text-slate-600">Bed Occupancy</span>
                <span className="text-sm font-semibold text-slate-900">87%</span>
              </div>
              <Progress value={87} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm text-slate-600">ICU Occupancy</span>
                <span className="text-sm font-semibold text-slate-900">72%</span>
              </div>
              <Progress value={72} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm text-slate-600">Staff Availability</span>
                <span className="text-sm font-semibold text-slate-900">91%</span>
              </div>
              <Progress value={91} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm text-slate-600">Equipment Utilization</span>
                <span className="text-sm font-semibold text-slate-900">68%</span>
              </div>
              <Progress value={68} className="h-2" />
            </div>
          </div>
          <Separator className="my-4" />
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center">
              <p className="text-xl font-bold text-slate-900">23m</p>
              <p className="text-[11px] text-slate-500">Avg Wait Time</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-slate-900">1,247</p>
              <p className="text-[11px] text-slate-500">Monthly Patients</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-slate-900">4.6/5</p>
              <p className="text-[11px] text-slate-500">Satisfaction</p>
            </div>
          </div>
        </Card>

        {/* Active Doctors */}
        <Card className="p-5 border-slate-200 bg-white">
          <div className="flex items-center gap-2 mb-4">
            <Users className="h-5 w-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-slate-900">
              Active Doctors Today
            </h2>
          </div>
          <div className="space-y-3">
            {doctors
              .filter((d) =>
                d.availability.some((a) => a.day === "Monday")
              )
              .map((doc) => {
                const docAppts = todayAppointments.filter(
                  (a) => a.doctorId === doc.id
                );
                const triageAssigned = activeTriage.filter(
                  (t) => t.assignedDoctorId === doc.id
                );
                return (
                  <div
                    key={doc.id}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-3 hover:bg-slate-50 transition-colors"
                  >
                    <Avatar>
                      <AvatarFallback className="bg-blue-100 text-xs font-medium text-blue-700">
                        {doc.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900">
                        {doc.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {doc.specialty} &middot; {doc.department}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {docAppts.length > 0 && (
                        <Badge variant="outline" className="text-[10px] border-teal-200 bg-teal-50 text-teal-700">
                          {docAppts.length} appt
                        </Badge>
                      )}
                      {triageAssigned.length > 0 && (
                        <Badge variant="outline" className="text-[10px] border-orange-200 bg-orange-50 text-orange-700">
                          {triageAssigned.length} ER
                        </Badge>
                      )}
                      <div className="flex items-center gap-0.5 text-amber-500">
                        <span className="text-xs font-medium">{doc.rating}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </Card>
      </div>
    </div>
  );
}
