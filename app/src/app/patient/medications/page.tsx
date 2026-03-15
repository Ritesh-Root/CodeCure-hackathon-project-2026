"use client";

import { useState, useMemo } from "react";
import { medications } from "@/data";
import type { Medication } from "@/data";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

// Simulate current patient as P001 (Aarav Sharma)
const CURRENT_PATIENT_ID = "P001";
const TODAY = "2026-03-15";

interface ScheduleItem {
  medicationId: string;
  medicationName: string;
  dosage: string;
  time: string;
  taken: boolean;
}

function getDaysUntilRefill(refillDate: string): number {
  const today = new Date(TODAY);
  const refill = new Date(refillDate);
  const diff = refill.getTime() - today.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatTime(time: string): string {
  const [h, m] = time.split(":");
  const hour = parseInt(h, 10);
  const ampm = hour >= 12 ? "PM" : "AM";
  const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
  return `${displayHour}:${m} ${ampm}`;
}

function getWeeklyAdherence(
  meds: Medication[]
): { date: string; label: string; status: "full" | "partial" | "missed" | "future" }[] {
  const days = [
    { date: "2026-03-09", label: "Sun" },
    { date: "2026-03-10", label: "Mon" },
    { date: "2026-03-11", label: "Tue" },
    { date: "2026-03-12", label: "Wed" },
    { date: "2026-03-13", label: "Thu" },
    { date: "2026-03-14", label: "Fri" },
    { date: "2026-03-15", label: "Sat" },
  ];

  return days.map((day) => {
    if (day.date > TODAY) {
      return { ...day, status: "future" as const };
    }

    let totalMeds = 0;
    let takenMeds = 0;

    for (const med of meds) {
      const entry = med.adherenceLog.find((e) => e.date === day.date);
      if (entry) {
        totalMeds++;
        if (entry.taken) takenMeds++;
      }
    }

    if (totalMeds === 0) return { ...day, status: "future" as const };
    if (takenMeds === totalMeds) return { ...day, status: "full" as const };
    if (takenMeds > 0) return { ...day, status: "partial" as const };
    return { ...day, status: "missed" as const };
  });
}

function getStreak(
  meds: Medication[]
): number {
  const dates = [
    "2026-03-14",
    "2026-03-13",
    "2026-03-12",
    "2026-03-11",
    "2026-03-10",
    "2026-03-09",
    "2026-03-08",
  ];

  let streak = 0;
  for (const date of dates) {
    let allTaken = true;
    let hasMeds = false;
    for (const med of meds) {
      const entry = med.adherenceLog.find((e) => e.date === date);
      if (entry) {
        hasMeds = true;
        if (!entry.taken) {
          allTaken = false;
          break;
        }
      }
    }
    if (!hasMeds || !allTaken) break;
    streak++;
  }
  return streak;
}

const statusColorMap = {
  full: "bg-emerald-500",
  partial: "bg-amber-400",
  missed: "bg-red-500",
  future: "bg-zinc-200 dark:bg-zinc-700",
};

export default function PatientMedicationsPage() {
  const myMeds = useMemo(
    () => medications.filter((m) => m.patientId === CURRENT_PATIENT_ID),
    []
  );

  const todaySchedule = useMemo<ScheduleItem[]>(() => {
    const items: ScheduleItem[] = [];
    for (const med of myMeds) {
      for (const time of med.times) {
        const todayEntry = med.adherenceLog.find((e) => e.date === TODAY);
        items.push({
          medicationId: med.id,
          medicationName: med.name,
          dosage: med.dosage,
          time,
          taken: todayEntry?.taken ?? false,
        });
      }
    }
    items.sort((a, b) => a.time.localeCompare(b.time));
    return items;
  }, [myMeds]);

  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const item of todaySchedule) {
      initial[`${item.medicationId}-${item.time}`] = item.taken;
    }
    return initial;
  });

  const weeklyAdherence = useMemo(() => getWeeklyAdherence(myMeds), [myMeds]);
  const streak = useMemo(() => getStreak(myMeds), [myMeds]);

  const toggleCheck = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const todayFormatted = new Date(TODAY + "T00:00:00").toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-zinc-50 p-4 dark:bg-zinc-950 sm:p-6">
      <div className="mx-auto max-w-2xl space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            My Medications
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {todayFormatted}
          </p>
        </div>

        {/* Today's Schedule */}
        <Card>
          <CardHeader>
            <CardTitle>Today&apos;s Schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todaySchedule.map((item) => {
                const key = `${item.medicationId}-${item.time}`;
                const isChecked = checkedItems[key];
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggleCheck(key)}
                    className={`flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left transition-all ${
                      isChecked
                        ? "border-emerald-500 bg-emerald-50 dark:border-emerald-600 dark:bg-emerald-950/30"
                        : "border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-zinc-600"
                    }`}
                  >
                    {/* Checkbox */}
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                        isChecked
                          ? "border-emerald-500 bg-emerald-500 text-white"
                          : "border-zinc-300 dark:border-zinc-600"
                      }`}
                    >
                      {isChecked && (
                        <svg
                          className="h-5 w-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={3}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1">
                      <p
                        className={`text-base font-semibold ${
                          isChecked
                            ? "text-emerald-700 line-through dark:text-emerald-400"
                            : "text-zinc-900 dark:text-zinc-100"
                        }`}
                      >
                        {item.medicationName}
                      </p>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">
                        {item.dosage}
                      </p>
                    </div>

                    {/* Time */}
                    <div
                      className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                        isChecked
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400"
                          : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                      }`}
                    >
                      {formatTime(item.time)}
                    </div>
                  </button>
                );
              })}
              {todaySchedule.length === 0 && (
                <p className="py-8 text-center text-zinc-400">
                  No medications scheduled for today.
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Adherence Streak */}
        <Card>
          <CardHeader>
            <CardTitle>Adherence Streak</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4 text-center">
              <span className="text-5xl font-bold text-emerald-600">{streak}</span>
              <span className="ml-2 text-lg text-zinc-500 dark:text-zinc-400">
                day{streak !== 1 ? "s" : ""} in a row
              </span>
            </div>
            <div className="flex justify-center gap-2">
              {weeklyAdherence.map((day) => (
                <div key={day.date} className="flex flex-col items-center gap-1.5">
                  <div
                    className={`h-10 w-10 rounded-lg ${statusColorMap[day.status]} transition-all`}
                    title={`${day.label}: ${day.status}`}
                  />
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {day.label}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded bg-emerald-500" />
                All taken
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded bg-amber-400" />
                Partial
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded bg-red-500" />
                Missed
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded bg-zinc-200 dark:bg-zinc-700" />
                Upcoming
              </span>
            </div>
          </CardContent>
        </Card>

        <Separator />

        {/* All Medications */}
        <div>
          <h2 className="mb-4 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            All Medications
          </h2>
          <div className="space-y-3">
            {myMeds.map((med) => {
              const daysUntilRefill = getDaysUntilRefill(med.refillDate);
              const refillSoon = daysUntilRefill <= 7 && daysUntilRefill >= 0;
              return (
                <Card key={med.id}>
                  <CardContent>
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                          {med.name}
                        </h3>
                        <div className="mt-1 space-y-0.5 text-sm text-zinc-500 dark:text-zinc-400">
                          <p>Dosage: {med.dosage}</p>
                          <p>Frequency: {med.frequency}</p>
                          <p>
                            Times:{" "}
                            {med.times.map((t) => formatTime(t)).join(", ")}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        {refillSoon && (
                          <Badge variant="destructive" className="mb-2">
                            Refill Soon
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2 dark:bg-zinc-800/50">
                      <span className="text-sm text-zinc-500 dark:text-zinc-400">
                        Next refill
                      </span>
                      <div className="text-right">
                        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                          {formatDate(med.refillDate)}
                        </span>
                        <span className="ml-2 text-xs text-zinc-400">
                          ({daysUntilRefill > 0 ? `${daysUntilRefill} days` : daysUntilRefill === 0 ? "Today" : "Overdue"})
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
