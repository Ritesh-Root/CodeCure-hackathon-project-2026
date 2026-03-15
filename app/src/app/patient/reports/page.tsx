"use client";

import { patients, appointments, medications } from "@/data";
import { doctors } from "@/data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Heart,
  Thermometer,
  Activity,
  Weight,
  Calculator,
  Download,
  Calendar,
  Pill,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  Droplets,
  Shield,
  User,
} from "lucide-react";

// Use first patient P001
const patient = patients.find((p) => p.id === "P001")!;
const patientAppointments = appointments
  .filter((a) => a.patientId === "P001")
  .sort((a, b) => b.date.localeCompare(a.date));
const patientMedications = medications.filter((m) => m.patientId === "P001");

// Mock vitals data
interface Vital {
  label: string;
  value: string;
  unit: string;
  trend: "Stable" | "Improving" | "Needs Attention";
  icon: React.ElementType;
  readings: number[];
  maxReading: number;
}

const vitals: Vital[] = [
  {
    label: "Heart Rate",
    value: "78",
    unit: "bpm",
    trend: "Stable",
    icon: Heart,
    readings: [82, 76, 80, 78, 78],
    maxReading: 100,
  },
  {
    label: "Blood Pressure",
    value: "130/85",
    unit: "mmHg",
    trend: "Needs Attention",
    icon: Activity,
    readings: [140, 138, 135, 132, 130],
    maxReading: 160,
  },
  {
    label: "Temperature",
    value: "98.4",
    unit: "\u00B0F",
    trend: "Stable",
    icon: Thermometer,
    readings: [98.6, 98.2, 98.8, 98.4, 98.4],
    maxReading: 102,
  },
  {
    label: "Weight",
    value: "82",
    unit: "kg",
    trend: "Improving",
    icon: Weight,
    readings: [85, 84, 83.5, 83, 82],
    maxReading: 100,
  },
  {
    label: "BMI",
    value: "26.8",
    unit: "kg/m\u00B2",
    trend: "Improving",
    icon: Calculator,
    readings: [27.8, 27.5, 27.3, 27.0, 26.8],
    maxReading: 35,
  },
];

const trendColors: Record<string, string> = {
  Stable: "bg-blue-100 text-blue-700",
  Improving: "bg-emerald-100 text-emerald-700",
  "Needs Attention": "bg-amber-100 text-amber-700",
};

const trendIcons: Record<string, React.ElementType> = {
  Stable: CheckCircle2,
  Improving: TrendingUp,
  "Needs Attention": AlertCircle,
};

function getDoctorName(doctorId: string): string {
  const doc = doctors.find((d) => d.id === doctorId);
  return doc ? doc.name : "Unknown Doctor";
}

function getAdherencePercent(
  log: { date: string; taken: boolean }[]
): number {
  if (log.length === 0) return 0;
  const taken = log.filter((l) => l.taken).length;
  return Math.round((taken / log.length) * 100);
}

export default function PatientReportsPage() {
  const handleDownload = () => {
    alert(
      "Your full health report is being prepared for download. This may take a moment."
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            My Health Summary
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Your personal health overview and history at a glance.
          </p>
        </div>
        <Button
          className="gap-2 bg-teal-600 text-white hover:bg-teal-700"
          onClick={handleDownload}
        >
          <Download className="size-4" />
          Download Full Report
        </Button>
      </div>

      {/* Personal Info */}
      <Card className="border-slate-200 bg-white">
        <CardContent className="p-5">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-full bg-teal-100 text-teal-700">
              <User className="size-6" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                {patient.name}
              </h2>
              <p className="text-sm text-slate-500">
                Patient ID: {patient.id}
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg bg-slate-50 p-3">
              <p className="text-xs font-medium text-slate-500">Age / Gender</p>
              <p className="text-sm font-semibold text-slate-900">
                {patient.age} years, {patient.gender}
              </p>
            </div>
            <div className="rounded-lg bg-slate-50 p-3">
              <div className="flex items-center gap-1.5">
                <Droplets className="size-3.5 text-red-500" />
                <p className="text-xs font-medium text-slate-500">Blood Type</p>
              </div>
              <p className="text-sm font-semibold text-slate-900">
                {patient.bloodType}
              </p>
            </div>
            <div className="rounded-lg bg-slate-50 p-3">
              <div className="flex items-center gap-1.5">
                <AlertCircle className="size-3.5 text-amber-500" />
                <p className="text-xs font-medium text-slate-500">Allergies</p>
              </div>
              <div className="mt-0.5 flex flex-wrap gap-1">
                {patient.allergies.length > 0 ? (
                  patient.allergies.map((a) => (
                    <Badge
                      key={a}
                      className="bg-red-50 text-xs text-red-700"
                    >
                      {a}
                    </Badge>
                  ))
                ) : (
                  <span className="text-sm text-slate-400">None</span>
                )}
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 p-3">
              <div className="flex items-center gap-1.5">
                <Shield className="size-3.5 text-blue-500" />
                <p className="text-xs font-medium text-slate-500">Conditions</p>
              </div>
              <div className="mt-0.5 flex flex-wrap gap-1">
                {patient.conditions.map((c) => (
                  <Badge
                    key={c}
                    className="bg-blue-50 text-xs text-blue-700"
                  >
                    {c}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Vitals History */}
      <div>
        <h2 className="mb-3 text-lg font-medium text-slate-800">
          Vitals History
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {vitals.map((vital) => {
            const Icon = vital.icon;
            const TrendIcon = trendIcons[vital.trend];
            return (
              <Card key={vital.label} className="border-slate-200 bg-white">
                <CardContent className="p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex size-8 items-center justify-center rounded-lg bg-teal-50">
                      <Icon className="size-4 text-teal-600" />
                    </div>
                    <Badge
                      className={`text-[10px] font-medium ${trendColors[vital.trend]}`}
                    >
                      <TrendIcon className="mr-0.5 size-2.5" />
                      {vital.trend}
                    </Badge>
                  </div>
                  <p className="text-2xl font-bold text-slate-900">
                    {vital.value}
                  </p>
                  <p className="text-xs text-slate-500">
                    {vital.label} ({vital.unit})
                  </p>

                  {/* Mini bar chart for last 5 readings */}
                  <div className="mt-3 flex items-end gap-1" style={{ height: 32 }}>
                    {vital.readings.map((r, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-teal-400 transition-all"
                        style={{
                          height: `${(r / vital.maxReading) * 30}px`,
                          opacity: 0.5 + (i / vital.readings.length) * 0.5,
                        }}
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-center text-[9px] text-slate-400">
                    Last 5 readings
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <Separator />

      {/* Visit History */}
      <div>
        <h2 className="mb-3 text-lg font-medium text-slate-800">
          Visit History
        </h2>
        <div className="space-y-3">
          {patientAppointments.map((appt) => {
            const statusColor =
              appt.status === "completed"
                ? "bg-emerald-100 text-emerald-700"
                : appt.status === "scheduled"
                  ? "bg-blue-100 text-blue-700"
                  : appt.status === "cancelled"
                    ? "bg-red-100 text-red-700"
                    : "bg-slate-100 text-slate-600";
            return (
              <Card key={appt.id} className="border-slate-200 bg-white">
                <CardContent className="flex items-start gap-4 p-4">
                  {/* Timeline dot */}
                  <div className="flex flex-col items-center pt-1">
                    <div className="size-3 rounded-full bg-teal-500" />
                    <div className="mt-1 h-full w-px bg-slate-200" />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="flex items-center gap-1.5 text-sm font-medium text-slate-900">
                        <Calendar className="size-3.5 text-slate-400" />
                        {new Date(appt.date).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                        {" at "}
                        {appt.time}
                      </span>
                      <Badge className={`text-xs ${statusColor}`}>
                        {appt.status}
                      </Badge>
                      <Badge className="bg-slate-100 text-xs text-slate-600">
                        {appt.type}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-slate-600">
                      {getDoctorName(appt.doctorId)}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">{appt.notes}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <Separator />

      {/* Medications Summary */}
      <div>
        <h2 className="mb-3 text-lg font-medium text-slate-800">
          Medications Summary
        </h2>
        {patientMedications.length === 0 ? (
          <p className="text-sm text-slate-500">No active medications.</p>
        ) : (
          <div className="space-y-3">
            {patientMedications.map((med) => {
              const adherence = getAdherencePercent(med.adherenceLog);
              const adherenceColor =
                adherence >= 90
                  ? "text-emerald-600"
                  : adherence >= 70
                    ? "text-amber-600"
                    : "text-red-600";
              return (
                <Card key={med.id} className="border-slate-200 bg-white">
                  <CardContent className="p-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 items-center justify-center rounded-lg bg-purple-50">
                          <Pill className="size-4 text-purple-600" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {med.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {med.dosage} &middot; {med.frequency} &middot; Refill{" "}
                            {new Date(med.refillDate).toLocaleDateString(
                              "en-IN",
                              {
                                day: "numeric",
                                month: "short",
                              }
                            )}
                          </p>
                        </div>
                      </div>
                      <div className="w-full sm:w-48">
                        <div className="mb-1 flex items-center justify-between">
                          <span className="text-xs text-slate-500">
                            Adherence
                          </span>
                          <span
                            className={`text-xs font-semibold ${adherenceColor}`}
                          >
                            {adherence}%
                          </span>
                        </div>
                        <Progress value={adherence}>
                          <ProgressLabel className="sr-only">
                            Adherence
                          </ProgressLabel>
                        </Progress>
                      </div>
                    </div>

                    {/* Adherence dots */}
                    <div className="mt-3 flex items-center gap-1">
                      <span className="mr-1 text-[10px] text-slate-400">
                        Last 7 days:
                      </span>
                      {med.adherenceLog.map((entry, i) => (
                        <div
                          key={i}
                          className={`size-4 rounded-full text-center text-[8px] font-bold leading-4 ${
                            entry.taken
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-red-100 text-red-600"
                          }`}
                          title={`${entry.date}: ${entry.taken ? "Taken" : "Missed"}`}
                        >
                          {entry.taken ? "\u2713" : "\u2717"}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Insurance Info */}
      <Card className="border-slate-200 bg-white">
        <CardContent className="p-4">
          <h3 className="mb-2 text-sm font-semibold text-slate-700">
            Insurance Information
          </h3>
          <div className="overflow-hidden rounded-lg border border-slate-200">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50">
                  <TableHead className="text-xs">Provider</TableHead>
                  <TableHead className="text-xs">Policy Number</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="text-sm font-medium text-slate-700">
                    {patient.insurance.provider}
                  </TableCell>
                  <TableCell className="text-sm text-slate-600">
                    {patient.insurance.policyNumber}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Emergency Contact */}
      <Card className="border-slate-200 bg-white">
        <CardContent className="flex items-center gap-3 p-4">
          <div className="flex size-9 items-center justify-center rounded-lg bg-red-50">
            <AlertCircle className="size-4 text-red-500" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">
              Emergency Contact
            </p>
            <p className="text-sm font-semibold text-slate-900">
              {patient.emergencyContact.name} ({patient.emergencyContact.relation}) &mdash;{" "}
              {patient.emergencyContact.phone}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
