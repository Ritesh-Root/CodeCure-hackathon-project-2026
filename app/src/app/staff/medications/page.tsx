"use client";

import { useState, useMemo } from "react";
import { patients, medications } from "@/data";
import type { Medication } from "@/data";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

interface PatientCompliance {
  patientId: string;
  patientName: string;
  medications: Medication[];
  adherenceRate: number;
  status: "Good" | "At Risk" | "Critical";
  lastMissed: string | null;
}

function getAdherenceRate(meds: Medication[]): number {
  let totalEntries = 0;
  let takenEntries = 0;
  for (const med of meds) {
    for (const entry of med.adherenceLog) {
      totalEntries++;
      if (entry.taken) takenEntries++;
    }
  }
  return totalEntries === 0 ? 100 : Math.round((takenEntries / totalEntries) * 100);
}

function getStatus(rate: number): "Good" | "At Risk" | "Critical" {
  if (rate >= 80) return "Good";
  if (rate >= 60) return "At Risk";
  return "Critical";
}

function getLastMissed(meds: Medication[]): string | null {
  let lastMissedDate: string | null = null;
  for (const med of meds) {
    for (const entry of med.adherenceLog) {
      if (!entry.taken) {
        if (!lastMissedDate || entry.date > lastMissedDate) {
          lastMissedDate = entry.date;
        }
      }
    }
  }
  return lastMissedDate;
}

function getRecentMissedAlerts(
  complianceData: PatientCompliance[]
): { patientName: string; medicationName: string; missedTime: string }[] {
  const today = "2026-03-15";
  const yesterday = "2026-03-14";
  const alerts: { patientName: string; medicationName: string; missedTime: string }[] = [];

  for (const patient of complianceData) {
    for (const med of patient.medications) {
      for (const entry of med.adherenceLog) {
        if ((entry.date === today || entry.date === yesterday) && !entry.taken) {
          alerts.push({
            patientName: patient.patientName,
            medicationName: med.name,
            missedTime: `${entry.date} at ${med.times[0] || "scheduled time"}`,
          });
        }
      }
    }
  }
  return alerts;
}

function adherenceColor(rate: number): string {
  if (rate >= 80) return "bg-emerald-500";
  if (rate >= 60) return "bg-amber-500";
  return "bg-red-500";
}

function statusVariant(status: "Good" | "At Risk" | "Critical") {
  if (status === "Good") return "default" as const;
  if (status === "At Risk") return "secondary" as const;
  return "destructive" as const;
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "None";
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function StaffMedicationsPage() {
  const [expandedPatient, setExpandedPatient] = useState<string | null>(null);

  const complianceData = useMemo<PatientCompliance[]>(() => {
    const patientMedMap = new Map<string, Medication[]>();
    for (const med of medications) {
      const existing = patientMedMap.get(med.patientId) || [];
      existing.push(med);
      patientMedMap.set(med.patientId, existing);
    }

    const result: PatientCompliance[] = [];
    for (const [patientId, meds] of patientMedMap) {
      const patient = patients.find((p) => p.id === patientId);
      const rate = getAdherenceRate(meds);
      result.push({
        patientId,
        patientName: patient?.name || patientId,
        medications: meds,
        adherenceRate: rate,
        status: getStatus(rate),
        lastMissed: getLastMissed(meds),
      });
    }

    result.sort((a, b) => a.adherenceRate - b.adherenceRate);
    return result;
  }, []);

  const alerts = useMemo(() => getRecentMissedAlerts(complianceData), [complianceData]);

  const totalPatients = complianceData.length;
  const avgAdherence =
    totalPatients === 0
      ? 0
      : Math.round(
          complianceData.reduce((sum, p) => sum + p.adherenceRate, 0) / totalPatients
        );
  const criticalCount = complianceData.filter((p) => p.status === "Critical").length;

  return (
    <div className="min-h-screen bg-zinc-50 p-6 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Medication Compliance
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Monitor patient medication adherence and intervene when needed
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                Patients on Medications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                {totalPatients}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                Average Adherence Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                {avgAdherence}%
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                Critical Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-red-600">{criticalCount}</p>
            </CardContent>
          </Card>
        </div>

        {/* Patient Compliance Table */}
        <Card>
          <CardHeader>
            <CardTitle>Patient Compliance Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient Name</TableHead>
                  <TableHead>Medications</TableHead>
                  <TableHead className="min-w-[200px]">Adherence Rate</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Missed</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {complianceData.map((patient) => (
                  <>
                    <TableRow
                      key={patient.patientId}
                      className="cursor-pointer"
                      onClick={() =>
                        setExpandedPatient(
                          expandedPatient === patient.patientId
                            ? null
                            : patient.patientId
                        )
                      }
                    >
                      <TableCell className="font-medium">
                        {patient.patientName}
                      </TableCell>
                      <TableCell>{patient.medications.length}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="h-2 w-full max-w-[120px] overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
                            <div
                              className={`h-full rounded-full transition-all ${adherenceColor(patient.adherenceRate)}`}
                              style={{ width: `${patient.adherenceRate}%` }}
                            />
                          </div>
                          <span
                            className={`text-sm font-semibold ${
                              patient.adherenceRate >= 80
                                ? "text-emerald-600"
                                : patient.adherenceRate >= 60
                                  ? "text-amber-600"
                                  : "text-red-600"
                            }`}
                          >
                            {patient.adherenceRate}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={statusVariant(patient.status)}>
                          {patient.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-zinc-500">
                        {formatDate(patient.lastMissed)}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            setExpandedPatient(
                              expandedPatient === patient.patientId
                                ? null
                                : patient.patientId
                            );
                          }}
                        >
                          {expandedPatient === patient.patientId
                            ? "Hide Details"
                            : "View Details"}
                        </Button>
                      </TableCell>
                    </TableRow>
                    {expandedPatient === patient.patientId && (
                      <TableRow key={`${patient.patientId}-details`}>
                        <TableCell colSpan={6}>
                          <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-900">
                            <h4 className="mb-3 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                              Medication Details for {patient.patientName}
                            </h4>
                            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                              {patient.medications.map((med) => {
                                const medRate = getAdherenceRate([med]);
                                return (
                                  <div
                                    key={med.id}
                                    className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-800"
                                  >
                                    <div className="mb-1 font-medium text-zinc-900 dark:text-zinc-100">
                                      {med.name}
                                    </div>
                                    <div className="space-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                                      <p>Dosage: {med.dosage}</p>
                                      <p>Frequency: {med.frequency}</p>
                                      <p>Times: {med.times.join(", ")}</p>
                                      <p>Refill: {formatDate(med.refillDate)}</p>
                                    </div>
                                    <div className="mt-2 flex items-center gap-2">
                                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
                                        <div
                                          className={`h-full rounded-full ${adherenceColor(medRate)}`}
                                          style={{ width: `${medRate}%` }}
                                        />
                                      </div>
                                      <span className="text-xs font-semibold">
                                        {medRate}%
                                      </span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Alerts Section */}
        {alerts.length > 0 && (
          <div>
            <h2 className="mb-4 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              Recent Missed Dose Alerts
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {alerts.map((alert, i) => (
                <Card key={i} className="border-red-200 dark:border-red-900">
                  <CardContent className="pt-0">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-900/30">
                        !
                      </div>
                      <div>
                        <p className="font-medium text-zinc-900 dark:text-zinc-100">
                          {alert.patientName}
                        </p>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                          Missed{" "}
                          <span className="font-medium">{alert.medicationName}</span>
                        </p>
                        <p className="text-xs text-zinc-400 dark:text-zinc-500">
                          {alert.missedTime}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
