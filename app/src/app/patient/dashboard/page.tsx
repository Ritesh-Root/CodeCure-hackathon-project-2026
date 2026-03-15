"use client";

import Link from "next/link";
import { patients, appointments, medications, doctors } from "@/data";
import { useRole } from "@/context/role-context";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

const healthTips = [
  "Stay hydrated -- aim for 8 glasses of water today.",
  "A 20-minute walk can boost your mood and energy levels.",
  "Remember to take deep breaths throughout the day to manage stress.",
  "Eating a handful of nuts daily supports heart health.",
  "Good sleep is medicine -- aim for 7-8 hours tonight.",
  "Stretching for 5 minutes every hour keeps your body happy.",
  "A colorful plate is a healthy plate -- add fruits and veggies.",
];

function getTodayString() {
  return "2026-03-15";
}

function getHealthTip() {
  const dayIndex = new Date().getDay();
  return healthTips[dayIndex % healthTips.length];
}

function formatTime12h(time24: string) {
  const [h, m] = time24.split(":");
  const hour = parseInt(h, 10);
  const ampm = hour >= 12 ? "PM" : "AM";
  const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
  return `${displayHour}:${m} ${ampm}`;
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function getAdherenceStreak(log: { date: string; taken: boolean }[]): number {
  const sorted = [...log].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  let streak = 0;
  for (const entry of sorted) {
    if (entry.taken) streak++;
    else break;
  }
  return streak;
}

export default function PatientDashboardPage() {
  const { currentPatient } = useRole();
  const patient = currentPatient ?? patients[0];
  const today = getTodayString();

  // Filter data for current patient
  const patientAppointments = appointments
    .filter((a) => a.patientId === patient.id && a.status === "scheduled")
    .sort((a, b) => {
      const dateA = new Date(`${a.date}T${a.time}`);
      const dateB = new Date(`${b.date}T${b.time}`);
      return dateA.getTime() - dateB.getTime();
    })
    .slice(0, 3);

  const patientMedications = medications.filter(
    (m) => m.patientId === patient.id
  );

  // Count today's pending med doses
  const todayMedCount = patientMedications.reduce(
    (count, med) => count + med.times.length,
    0
  );

  // Overall adherence streak (minimum streak across all patient's meds)
  const overallStreak =
    patientMedications.length > 0
      ? Math.min(
          ...patientMedications.map((m) => getAdherenceStreak(m.adherenceLog))
        )
      : 0;

  // Mock vitals for health summary
  const vitals = {
    heartRate: 72,
    bloodPressure: "128/82",
    weight: 78,
    lastChecked: "Mar 14, 2026",
  };

  const getDoctorName = (doctorId: string) => {
    const doc = doctors.find((d) => d.id === doctorId);
    return doc?.name ?? "Unknown Doctor";
  };

  const getDoctorSpecialty = (doctorId: string) => {
    const doc = doctors.find((d) => d.id === doctorId);
    return doc?.specialty ?? "";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-cyan-50">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <section className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Welcome back, {patient.name.split(" ")[0]}
          </h1>
          <p className="mt-1 text-lg text-gray-500">
            Here is your health overview for today.
          </p>
          <div className="mt-4 flex items-start gap-3 rounded-xl border border-teal-200 bg-teal-50 p-4">
            <span
              className="mt-0.5 text-2xl"
              role="img"
              aria-label="lightbulb"
            >
              &#128161;
            </span>
            <div>
              <p className="text-sm font-semibold text-teal-800">
                Health Tip of the Day
              </p>
              <p className="text-sm text-teal-700">{getHealthTip()}</p>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mb-8">
          <h2 className="mb-4 text-xl font-semibold text-gray-800">
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Link href="/patient/appointments" className="group">
              <Card className="h-full border-transparent bg-white transition-shadow hover:shadow-md hover:ring-teal-300">
                <CardContent className="flex flex-col items-center gap-2 pt-2 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 text-2xl">
                    &#128197;
                  </span>
                  <p className="text-sm font-semibold text-gray-800 group-hover:text-teal-700">
                    Book Appointment
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/patient/medications" className="group">
              <Card className="h-full border-transparent bg-white transition-shadow hover:shadow-md hover:ring-teal-300">
                <CardContent className="flex flex-col items-center gap-2 pt-2 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-2xl">
                    &#128138;
                  </span>
                  <p className="text-sm font-semibold text-gray-800 group-hover:text-teal-700">
                    Today&apos;s Meds
                  </p>
                  <Badge variant="secondary" className="text-xs">
                    {todayMedCount} dose{todayMedCount !== 1 ? "s" : ""} today
                  </Badge>
                </CardContent>
              </Card>
            </Link>

            <Link href="/patient/telehealth" className="group">
              <Card className="h-full border-transparent bg-white transition-shadow hover:shadow-md hover:ring-teal-300">
                <CardContent className="flex flex-col items-center gap-2 pt-2 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-2xl">
                    &#128249;
                  </span>
                  <p className="text-sm font-semibold text-gray-800 group-hover:text-teal-700">
                    Join Telehealth
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/patient/reports" className="group">
              <Card className="h-full border-transparent bg-white transition-shadow hover:shadow-md hover:ring-teal-300">
                <CardContent className="flex flex-col items-center gap-2 pt-2 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-2xl">
                    &#128202;
                  </span>
                  <p className="text-sm font-semibold text-gray-800 group-hover:text-teal-700">
                    Health Summary
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </section>

        <Separator className="mb-8" />

        {/* Upcoming Appointments */}
        <section className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-800">
              Upcoming Appointments
            </h2>
            <Link href="/patient/appointments">
              <Button variant="outline" size="sm">
                View All
              </Button>
            </Link>
          </div>

          {patientAppointments.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="py-8 text-center">
                <p className="text-gray-500">
                  No upcoming appointments scheduled.
                </p>
                <Link href="/patient/appointments">
                  <Button className="mt-4 bg-teal-600 hover:bg-teal-700">
                    Book an Appointment
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {patientAppointments.map((appt) => (
                <Card
                  key={appt.id}
                  className="border-l-4 border-l-teal-500 bg-white transition-shadow hover:shadow-md"
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-base font-semibold text-gray-900">
                        {getDoctorName(appt.doctorId)}
                      </CardTitle>
                      <Badge
                        variant={
                          appt.type === "telehealth" ? "secondary" : "outline"
                        }
                        className="ml-2 shrink-0 text-xs"
                      >
                        {appt.type === "telehealth"
                          ? "Telehealth"
                          : "In-Person"}
                      </Badge>
                    </div>
                    <CardDescription className="text-sm text-gray-500">
                      {getDoctorSpecialty(appt.doctorId)}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1.5">
                        <span aria-hidden="true">&#128197;</span>
                        <span>{formatDate(appt.date)}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span aria-hidden="true">&#128336;</span>
                        <span>{formatTime12h(appt.time)}</span>
                      </div>
                    </div>
                    <div className="mt-3">
                      <Badge
                        variant="default"
                        className="bg-teal-100 text-teal-800"
                      >
                        {appt.status.charAt(0).toUpperCase() +
                          appt.status.slice(1)}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        <Separator className="mb-8" />

        {/* Today's Medications */}
        <section className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-800">
              Today&apos;s Medications
            </h2>
            {overallStreak > 0 && (
              <div className="flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-sm font-medium text-amber-700 ring-1 ring-amber-200">
                <span aria-hidden="true">&#128293;</span>
                {overallStreak}-day streak!
              </div>
            )}
          </div>

          {patientMedications.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="py-8 text-center">
                <p className="text-gray-500">No medications on record.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {patientMedications.map((med) => {
                const todayEntry = med.adherenceLog.find(
                  (e) => e.date === today
                );
                const taken = todayEntry?.taken ?? false;

                return (
                  <Card
                    key={med.id}
                    className={`bg-white transition-shadow hover:shadow-sm ${
                      taken ? "opacity-80" : ""
                    }`}
                  >
                    <CardContent className="flex items-center gap-4 py-3">
                      {/* Visual checkbox */}
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 text-lg ${
                          taken
                            ? "border-teal-500 bg-teal-500 text-white"
                            : "border-gray-300 bg-white text-transparent"
                        }`}
                        role="checkbox"
                        aria-checked={taken}
                        aria-label={`${med.name} ${
                          taken ? "taken" : "pending"
                        }`}
                      >
                        {taken ? "\u2713" : ""}
                      </div>

                      {/* Medication info */}
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-base font-semibold ${
                            taken
                              ? "text-gray-400 line-through"
                              : "text-gray-900"
                          }`}
                        >
                          {med.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          {med.dosage} &middot; {med.frequency}
                        </p>
                      </div>

                      {/* Scheduled times */}
                      <div className="hidden shrink-0 flex-col items-end gap-1 sm:flex">
                        {med.times.map((t) => (
                          <Badge
                            key={t}
                            variant="outline"
                            className="text-xs font-normal"
                          >
                            {formatTime12h(t)}
                          </Badge>
                        ))}
                      </div>

                      {/* Mini 7-day streak visualization */}
                      <div className="hidden shrink-0 items-center gap-1 md:flex">
                        {med.adherenceLog.slice(-7).map((entry, i) => (
                          <div
                            key={i}
                            className={`h-3 w-3 rounded-sm ${
                              entry.taken ? "bg-teal-400" : "bg-gray-200"
                            }`}
                            title={`${entry.date}: ${
                              entry.taken ? "Taken" : "Missed"
                            }`}
                          />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}

              {/* Adherence progress bar */}
              <Card className="bg-gradient-to-r from-teal-50 to-white">
                <CardContent className="py-4">
                  <Progress
                    value={
                      patientMedications.length > 0
                        ? Math.round(
                            (patientMedications.filter((m) => {
                              const entry = m.adherenceLog.find(
                                (e) => e.date === today
                              );
                              return entry?.taken;
                            }).length /
                              patientMedications.length) *
                              100
                          )
                        : 0
                    }
                  >
                    <ProgressLabel className="text-sm text-gray-700">
                      Today&apos;s Adherence
                    </ProgressLabel>
                    <ProgressValue className="text-sm font-semibold text-teal-700" />
                  </Progress>
                </CardContent>
              </Card>
            </div>
          )}
        </section>

        <Separator className="mb-8" />

        {/* Health Summary */}
        <section className="mb-8">
          <h2 className="mb-4 text-xl font-semibold text-gray-800">
            Health Summary
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Card className="bg-white">
              <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
                <span className="text-3xl" aria-hidden="true">
                  &#10084;&#65039;
                </span>
                <p className="text-sm font-medium text-gray-500">Heart Rate</p>
                <p className="text-3xl font-bold text-rose-600">
                  {vitals.heartRate}{" "}
                  <span className="text-base font-normal text-gray-400">
                    bpm
                  </span>
                </p>
                <Badge variant="secondary" className="text-xs">
                  Normal
                </Badge>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
                <span className="text-3xl" aria-hidden="true">
                  &#129656;
                </span>
                <p className="text-sm font-medium text-gray-500">
                  Blood Pressure
                </p>
                <p className="text-3xl font-bold text-blue-600">
                  {vitals.bloodPressure}{" "}
                  <span className="text-base font-normal text-gray-400">
                    mmHg
                  </span>
                </p>
                <Badge variant="secondary" className="text-xs">
                  Slightly Elevated
                </Badge>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
                <span className="text-3xl" aria-hidden="true">
                  &#9878;&#65039;
                </span>
                <p className="text-sm font-medium text-gray-500">Weight</p>
                <p className="text-3xl font-bold text-gray-700">
                  {vitals.weight}{" "}
                  <span className="text-base font-normal text-gray-400">
                    kg
                  </span>
                </p>
                <Badge variant="secondary" className="text-xs">
                  Stable
                </Badge>
              </CardContent>
            </Card>
          </div>
          <p className="mt-3 text-right text-xs text-gray-400">
            Last updated: {vitals.lastChecked}
          </p>
        </section>
      </div>
    </div>
  );
}
