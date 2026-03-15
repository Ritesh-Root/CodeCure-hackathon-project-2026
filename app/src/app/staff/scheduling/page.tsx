"use client";

import { useState } from "react";
import { appointments, doctors, patients } from "@/data";
import type { Appointment } from "@/data";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  CalendarDays,
  Clock,
  Video,
  MapPin,
  Sparkles,
  AlertTriangle,
  Lightbulb,
  ChevronLeft,
  ChevronRight,
  User,
  Stethoscope,
} from "lucide-react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const FULL_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
const TIME_SLOTS = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
];

// Week starting March 16, 2026 (Mon) through March 22, 2026 (Sun)
const WEEK_DATES = [
  "2026-03-16",
  "2026-03-17",
  "2026-03-18",
  "2026-03-19",
  "2026-03-20",
  "2026-03-21",
  "2026-03-22",
];

function getPatientName(patientId: string): string {
  return patients.find((p) => p.id === patientId)?.name ?? "Unknown Patient";
}

function getDoctorName(doctorId: string): string {
  return doctors.find((d) => d.id === doctorId)?.name ?? "Unknown Doctor";
}

function getDoctorSpecialty(doctorId: string): string {
  return doctors.find((d) => d.id === doctorId)?.specialty ?? "";
}

function formatTime(time: string): string {
  const [h, m] = time.split(":");
  const hour = parseInt(h);
  const ampm = hour >= 12 ? "PM" : "AM";
  const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
  return `${displayHour}:${m} ${ampm}`;
}

function getEndTime(startTime: string, duration: number): string {
  const [h, m] = startTime.split(":").map(Number);
  const totalMinutes = h * 60 + m + duration;
  const endH = Math.floor(totalMinutes / 60);
  const endM = totalMinutes % 60;
  return `${String(endH).padStart(2, "0")}:${String(endM).padStart(2, "0")}`;
}

function getSlotIndex(time: string): number {
  return TIME_SLOTS.indexOf(time);
}

function getSpanSlots(duration: number): number {
  return Math.ceil(duration / 30);
}

// Mock AI suggestions
const suggestedSlots = [
  {
    day: "Tuesday",
    time: "11:30",
    doctor: "Dr. Praveen Saxena",
    reason: "Low wait time expected - no adjacent appointments",
  },
  {
    day: "Wednesday",
    time: "14:00",
    doctor: "Dr. Raghav Menon",
    reason: "Doctor has consecutive availability block",
  },
  {
    day: "Thursday",
    time: "09:00",
    doctor: "Dr. Sneha Kulkarni",
    reason: "Peak efficiency slot - high completion rate historically",
  },
  {
    day: "Friday",
    time: "11:00",
    doctor: "Dr. Kavitha Ramesh",
    reason: "Patient preference match - morning slot available",
  },
];

const noShowRisks = [
  {
    appointmentId: "A011",
    patientName: "Karthik Sundaram",
    date: "Mar 16",
    time: "10:00 AM",
    risk: 34,
    factors: "Age 70+, previous cancellation pattern",
  },
  {
    appointmentId: "A012",
    patientName: "Ritu Singh",
    date: "Mar 16",
    time: "1:00 PM",
    risk: 28,
    factors: "Telehealth, depression diagnosis",
  },
  {
    appointmentId: "A014",
    patientName: "Deepika Nair",
    date: "Mar 20",
    time: "3:00 PM",
    risk: 42,
    factors: "Previously cancelled, late afternoon slot",
  },
];

export default function SchedulingPage() {
  const [showAI, setShowAI] = useState(true);
  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  // Get appointments for the current week that are scheduled
  const weekAppointments = appointments.filter((a) =>
    WEEK_DATES.includes(a.date)
  );

  // Build grid: for each day+time slot, find appointments
  function getAppointmentsForCell(
    dateIndex: number,
    timeSlot: string
  ): Appointment[] {
    const date = WEEK_DATES[dateIndex];
    return weekAppointments.filter(
      (a) => a.date === date && a.time === timeSlot
    );
  }

  // Track which cells are "covered" by multi-slot appointments
  function isCellCovered(dateIndex: number, slotIndex: number): boolean {
    const date = WEEK_DATES[dateIndex];
    return weekAppointments.some((a) => {
      if (a.date !== date) return false;
      const aSlotIndex = getSlotIndex(a.time);
      if (aSlotIndex < 0) return false;
      const span = getSpanSlots(a.duration);
      return slotIndex > aSlotIndex && slotIndex < aSlotIndex + span;
    });
  }

  function handleAppointmentClick(appt: Appointment) {
    setSelectedAppointment(appt);
    setDialogOpen(true);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
      <div className="flex h-screen">
        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="border-b bg-white/80 backdrop-blur-sm px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-teal-600 text-white shadow-lg shadow-teal-500/25">
                  <CalendarDays className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    Scheduling
                  </h1>
                  <p className="text-sm text-slate-500">
                    Week of March 16 - 22, 2026
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Prev
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Separator orientation="vertical" className="h-6" />
                <Button
                  variant={showAI ? "default" : "outline"}
                  size="sm"
                  className={`gap-2 ${
                    showAI
                      ? "bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 shadow-lg shadow-violet-500/25"
                      : ""
                  }`}
                  onClick={() => setShowAI(!showAI)}
                >
                  <Sparkles className="h-4 w-4" />
                  AI Suggestions
                </Button>
              </div>
            </div>
          </header>

          {/* Calendar Grid */}
          <div className="flex-1 overflow-auto p-4">
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
              {/* Day Headers */}
              <div className="grid grid-cols-[80px_repeat(7,1fr)] border-b bg-slate-50/80">
                <div className="p-3 text-xs font-medium text-slate-400 uppercase tracking-wider border-r">
                  Time
                </div>
                {DAYS.map((day, i) => (
                  <div
                    key={day}
                    className={`p-3 text-center border-r last:border-r-0 ${
                      i < 5 ? "bg-slate-50/80" : "bg-orange-50/40"
                    }`}
                  >
                    <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                      {day}
                    </div>
                    <div className="mt-1 text-lg font-semibold text-slate-700">
                      {16 + i}
                    </div>
                  </div>
                ))}
              </div>

              {/* Time Rows */}
              {TIME_SLOTS.map((slot, slotIdx) => (
                <div
                  key={slot}
                  className="grid grid-cols-[80px_repeat(7,1fr)] border-b last:border-b-0 group/row"
                >
                  {/* Time label */}
                  <div className="p-2 pr-3 text-right text-xs font-medium text-slate-400 border-r bg-slate-50/40 flex items-start justify-end pt-3">
                    {formatTime(slot)}
                  </div>

                  {/* Day cells */}
                  {DAYS.map((_, dayIdx) => {
                    const cellAppts = getAppointmentsForCell(dayIdx, slot);
                    const covered = isCellCovered(dayIdx, slotIdx);

                    if (covered) {
                      return (
                        <div
                          key={dayIdx}
                          className="border-r last:border-r-0 min-h-[52px]"
                        />
                      );
                    }

                    return (
                      <div
                        key={dayIdx}
                        className={`border-r last:border-r-0 min-h-[52px] p-0.5 relative ${
                          dayIdx >= 5 ? "bg-orange-50/20" : ""
                        } hover:bg-blue-50/30 transition-colors`}
                      >
                        {cellAppts.map((appt) => {
                          const span = getSpanSlots(appt.duration);
                          const isTelehealth = appt.type === "telehealth";

                          return (
                            <button
                              key={appt.id}
                              onClick={() => handleAppointmentClick(appt)}
                              className={`w-full text-left rounded-lg p-2 text-xs cursor-pointer transition-all hover:scale-[1.02] hover:shadow-md active:scale-[0.98] ${
                                isTelehealth
                                  ? "bg-gradient-to-br from-indigo-50 to-indigo-100/80 border border-indigo-200/60 text-indigo-900 hover:border-indigo-300"
                                  : "bg-gradient-to-br from-teal-50 to-teal-100/80 border border-teal-200/60 text-teal-900 hover:border-teal-300"
                              } ${
                                appt.status === "cancelled"
                                  ? "opacity-50 line-through"
                                  : ""
                              }`}
                              style={{
                                height: `${span * 52 - 4}px`,
                              }}
                            >
                              <div className="flex items-center gap-1 mb-0.5">
                                {isTelehealth ? (
                                  <Video className="h-3 w-3 flex-shrink-0" />
                                ) : (
                                  <MapPin className="h-3 w-3 flex-shrink-0" />
                                )}
                                <span className="font-semibold truncate">
                                  {getPatientName(appt.patientId).split(" ")[0]}
                                </span>
                              </div>
                              <div className="text-[10px] opacity-75 truncate">
                                {getDoctorName(appt.doctorId)
                                  .replace("Dr. ", "")
                                  .split(" ")[0]}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-6 mt-4 px-2">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-sm bg-gradient-to-br from-teal-100 to-teal-200 border border-teal-300" />
                <span className="text-xs text-slate-500">In-Person</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-sm bg-gradient-to-br from-indigo-100 to-indigo-200 border border-indigo-300" />
                <span className="text-xs text-slate-500">Telehealth</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-sm bg-orange-50 border border-orange-200" />
                <span className="text-xs text-slate-500">Weekend</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar - AI Panel */}
        {showAI && (
          <aside className="w-[340px] border-l bg-gradient-to-b from-violet-50/50 via-white to-indigo-50/30 overflow-y-auto flex-shrink-0">
            <div className="p-5">
              <div className="flex items-center gap-2 mb-5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-lg shadow-violet-500/25">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900">
                    AI Optimization
                  </h2>
                  <p className="text-[11px] text-slate-500">
                    Smart scheduling insights
                  </p>
                </div>
              </div>

              {/* Suggested Slots */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="h-4 w-4 text-amber-500" />
                  <h3 className="text-sm font-semibold text-slate-800">
                    Suggested Slots
                  </h3>
                </div>
                <div className="space-y-2.5">
                  {suggestedSlots.map((slot, i) => (
                    <Card
                      key={i}
                      className="p-3 border-violet-100/60 bg-white/80 hover:bg-white hover:shadow-md transition-all cursor-pointer group"
                    >
                      <div className="flex items-start justify-between mb-1.5">
                        <div>
                          <span className="text-sm font-medium text-slate-800">
                            {slot.day}
                          </span>
                          <span className="text-sm text-slate-500 ml-1.5">
                            {formatTime(slot.time)}
                          </span>
                        </div>
                        <Badge
                          variant="outline"
                          className="text-[10px] border-emerald-200 bg-emerald-50 text-emerald-700"
                        >
                          Optimal
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-500 mb-1.5">
                        {slot.doctor}
                      </p>
                      <p className="text-[11px] text-violet-600 leading-relaxed">
                        {slot.reason}
                      </p>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="mt-2 h-7 w-full text-xs text-violet-600 hover:text-violet-700 hover:bg-violet-50 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        Schedule Here
                      </Button>
                    </Card>
                  ))}
                </div>
              </div>

              <Separator className="my-5" />

              {/* No-Show Risk */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="h-4 w-4 text-orange-500" />
                  <h3 className="text-sm font-semibold text-slate-800">
                    No-Show Risk
                  </h3>
                </div>
                <div className="space-y-2.5">
                  {noShowRisks.map((risk, i) => (
                    <Card
                      key={i}
                      className="p-3 border-orange-100/60 bg-white/80"
                    >
                      <div className="flex items-start justify-between mb-1">
                        <span className="text-sm font-medium text-slate-800">
                          {risk.patientName}
                        </span>
                        <Badge
                          variant="outline"
                          className={`text-[10px] font-semibold ${
                            risk.risk >= 40
                              ? "border-red-200 bg-red-50 text-red-700"
                              : risk.risk >= 30
                              ? "border-orange-200 bg-orange-50 text-orange-700"
                              : "border-amber-200 bg-amber-50 text-amber-700"
                          }`}
                        >
                          {risk.risk}% risk
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-500 mb-1">
                        {risk.date} at {risk.time}
                      </p>
                      <p className="text-[11px] text-slate-400 italic">
                        {risk.factors}
                      </p>
                      <div className="mt-2 flex gap-1.5">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-6 text-[10px] px-2 flex-1"
                        >
                          Send Reminder
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-6 text-[10px] px-2 flex-1"
                        >
                          Reschedule
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              <Separator className="my-5" />

              {/* Quick Stats */}
              <div>
                <h3 className="text-sm font-semibold text-slate-800 mb-3">
                  Week Overview
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  <Card className="p-3 text-center bg-teal-50/50 border-teal-100">
                    <div className="text-2xl font-bold text-teal-700">
                      {
                        weekAppointments.filter(
                          (a) => a.status === "scheduled"
                        ).length
                      }
                    </div>
                    <div className="text-[10px] text-teal-600 mt-0.5">
                      Scheduled
                    </div>
                  </Card>
                  <Card className="p-3 text-center bg-indigo-50/50 border-indigo-100">
                    <div className="text-2xl font-bold text-indigo-700">
                      {
                        weekAppointments.filter(
                          (a) => a.type === "telehealth"
                        ).length
                      }
                    </div>
                    <div className="text-[10px] text-indigo-600 mt-0.5">
                      Telehealth
                    </div>
                  </Card>
                  <Card className="p-3 text-center bg-amber-50/50 border-amber-100">
                    <div className="text-2xl font-bold text-amber-700">87%</div>
                    <div className="text-[10px] text-amber-600 mt-0.5">
                      Utilization
                    </div>
                  </Card>
                  <Card className="p-3 text-center bg-emerald-50/50 border-emerald-100">
                    <div className="text-2xl font-bold text-emerald-700">
                      12m
                    </div>
                    <div className="text-[10px] text-emerald-600 mt-0.5">
                      Avg Wait
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* Appointment Detail Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          {selectedAppointment && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <span>Appointment Details</span>
                  <Badge
                    variant="outline"
                    className={
                      selectedAppointment.type === "telehealth"
                        ? "border-indigo-200 bg-indigo-50 text-indigo-700"
                        : "border-teal-200 bg-teal-50 text-teal-700"
                    }
                  >
                    {selectedAppointment.type === "telehealth" ? (
                      <Video className="h-3 w-3 mr-1" />
                    ) : (
                      <MapPin className="h-3 w-3 mr-1" />
                    )}
                    {selectedAppointment.type === "telehealth"
                      ? "Telehealth"
                      : "In-Person"}
                  </Badge>
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">
                      {getPatientName(selectedAppointment.patientId)}
                    </p>
                    <p className="text-xs text-slate-500">Patient</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 text-teal-700">
                    <Stethoscope className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">
                      {getDoctorName(selectedAppointment.doctorId)}
                    </p>
                    <p className="text-xs text-slate-500">
                      {getDoctorSpecialty(selectedAppointment.doctorId)}
                    </p>
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Date</p>
                    <p className="text-sm font-medium text-slate-800">
                      {new Date(
                        selectedAppointment.date + "T00:00:00"
                      ).toLocaleDateString("en-US", {
                        weekday: "long",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Time</p>
                    <p className="text-sm font-medium text-slate-800">
                      {formatTime(selectedAppointment.time)} -{" "}
                      {formatTime(
                        getEndTime(
                          selectedAppointment.time,
                          selectedAppointment.duration
                        )
                      )}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Duration</p>
                    <p className="text-sm font-medium text-slate-800">
                      {selectedAppointment.duration} minutes
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Status</p>
                    <Badge
                      variant="outline"
                      className={
                        selectedAppointment.status === "scheduled"
                          ? "border-blue-200 bg-blue-50 text-blue-700"
                          : selectedAppointment.status === "completed"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : selectedAppointment.status === "cancelled"
                          ? "border-red-200 bg-red-50 text-red-700"
                          : "border-amber-200 bg-amber-50 text-amber-700"
                      }
                    >
                      {selectedAppointment.status}
                    </Badge>
                  </div>
                </div>

                {selectedAppointment.notes && (
                  <>
                    <Separator />
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Notes</p>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {selectedAppointment.notes}
                      </p>
                    </div>
                  </>
                )}

                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    Reschedule
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
