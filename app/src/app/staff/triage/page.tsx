"use client";

import { useState } from "react";
import { triageCases, patients, doctors } from "@/data";
import type { TriageCase } from "@/data";
import { aiAssessments } from "@/data/triage";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertTriangle,
  Heart,
  Activity,
  Thermometer,
  Wind,
  Droplets,
  Clock,
  Sparkles,
  User,
  Stethoscope,
  ArrowUpRight,
  CheckCircle,
  XCircle,
  Timer,
  Brain,
} from "lucide-react";

function getPatientName(patientId: string) {
  return patients.find((p) => p.id === patientId)?.name ?? "Unknown";
}

function getPatient(patientId: string) {
  return patients.find((p) => p.id === patientId);
}

function getDoctorName(doctorId: string | null) {
  if (!doctorId) return "Unassigned";
  return doctors.find((d) => d.id === doctorId)?.name ?? "Unknown";
}

function getDoctorAvatar(doctorId: string | null) {
  if (!doctorId) return "?";
  return doctors.find((d) => d.id === doctorId)?.avatar ?? "?";
}

function severityColor(severity: number) {
  if (severity === 1) return "bg-red-500 text-white";
  if (severity === 2) return "bg-orange-500 text-white";
  if (severity === 3) return "bg-amber-500 text-white";
  if (severity === 4) return "bg-blue-500 text-white";
  return "bg-slate-400 text-white";
}

function severityBorder(severity: number) {
  if (severity === 1) return "border-l-red-500";
  if (severity === 2) return "border-l-orange-500";
  if (severity === 3) return "border-l-amber-500";
  if (severity === 4) return "border-l-blue-500";
  return "border-l-slate-400";
}

function severityLabel(severity: number) {
  if (severity === 1) return "Critical";
  if (severity === 2) return "Urgent";
  if (severity === 3) return "Moderate";
  if (severity === 4) return "Low";
  return "Non-Urgent";
}

function statusColor(status: string) {
  if (status === "in-treatment") return "border-emerald-200 bg-emerald-50 text-emerald-700";
  if (status === "waiting") return "border-amber-200 bg-amber-50 text-amber-700";
  if (status === "discharged") return "border-slate-200 bg-slate-50 text-slate-600";
  return "border-blue-200 bg-blue-50 text-blue-700";
}

function getWaitTime(arrivalTime: string) {
  const arrival = new Date(arrivalTime);
  const now = new Date("2026-03-15T13:00:00Z");
  const diff = Math.floor((now.getTime() - arrival.getTime()) / (1000 * 60));
  if (diff < 60) return `${diff}m`;
  return `${Math.floor(diff / 60)}h ${diff % 60}m`;
}

export default function TriagePage() {
  const [selectedCase, setSelectedCase] = useState<TriageCase | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [filter, setFilter] = useState<"all" | "waiting" | "in-treatment" | "discharged">("all");

  const filteredCases = triageCases
    .filter((t) => filter === "all" || t.status === filter)
    .sort((a, b) => a.severity - b.severity);

  const waitingCount = triageCases.filter((t) => t.status === "waiting").length;
  const treatingCount = triageCases.filter((t) => t.status === "in-treatment").length;
  const dischargedCount = triageCases.filter((t) => t.status === "discharged").length;
  const criticalCount = triageCases.filter((t) => t.severity <= 2).length;

  const handleCaseClick = (tcase: TriageCase) => {
    setSelectedCase(tcase);
    setDialogOpen(true);
  };

  const assessment = selectedCase
    ? aiAssessments.find((a) => a.caseId === selectedCase.id)
    : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-orange-50/20">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/25">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              ER Triage Queue
            </h1>
            <p className="text-sm text-slate-500">
              Real-time emergency case management with AI severity scoring
            </p>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 mb-6">
        <Card className="p-4 text-center bg-amber-50/50 border-amber-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Timer className="h-4 w-4 text-amber-600" />
            <span className="text-2xl font-bold text-amber-700">{waitingCount}</span>
          </div>
          <p className="text-[11px] text-amber-600 font-medium">Waiting</p>
        </Card>
        <Card className="p-4 text-center bg-emerald-50/50 border-emerald-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Stethoscope className="h-4 w-4 text-emerald-600" />
            <span className="text-2xl font-bold text-emerald-700">{treatingCount}</span>
          </div>
          <p className="text-[11px] text-emerald-600 font-medium">In Treatment</p>
        </Card>
        <Card className="p-4 text-center bg-red-50/50 border-red-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-center gap-2 mb-1">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <span className="text-2xl font-bold text-red-700">{criticalCount}</span>
          </div>
          <p className="text-[11px] text-red-600 font-medium">Critical/Urgent</p>
        </Card>
        <Card className="p-4 text-center bg-slate-50/50 border-slate-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-center gap-2 mb-1">
            <CheckCircle className="h-4 w-4 text-slate-500" />
            <span className="text-2xl font-bold text-slate-700">{dischargedCount}</span>
          </div>
          <p className="text-[11px] text-slate-500 font-medium">Discharged</p>
        </Card>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 mb-4">
        {(["all", "waiting", "in-treatment", "discharged"] as const).map((f) => (
          <Button
            key={f}
            variant={filter === f ? "default" : "outline"}
            size="sm"
            className={`text-xs capitalize ${
              filter === f
                ? "bg-gradient-to-r from-slate-800 to-slate-900 shadow-lg"
                : ""
            }`}
            onClick={() => setFilter(f)}
          >
            {f === "all" ? "All Cases" : f === "in-treatment" ? "In Treatment" : f.charAt(0).toUpperCase() + f.slice(1)}
          </Button>
        ))}
      </div>

      {/* Triage Cards */}
      <div className="space-y-3">
        {filteredCases.map((tcase) => {
          const patient = getPatient(tcase.patientId);
          return (
            <Card
              key={tcase.id}
              className={`border-l-4 ${severityBorder(tcase.severity)} bg-white hover:shadow-md transition-all cursor-pointer`}
              onClick={() => handleCaseClick(tcase)}
            >
              <div className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-slate-100 text-xs font-medium text-slate-600">
                        {getPatientName(tcase.patientId).split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-slate-900">
                          {getPatientName(tcase.patientId)}
                        </p>
                        <Badge className={`text-[10px] ${severityColor(tcase.severity)}`}>
                          {severityLabel(tcase.severity)}
                        </Badge>
                        <Badge variant="outline" className={`text-[10px] ${statusColor(tcase.status)}`}>
                          {tcase.status === "in-treatment" ? "In Treatment" : tcase.status.charAt(0).toUpperCase() + tcase.status.slice(1)}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {patient?.age}y, {patient?.gender} &middot; {patient?.bloodType} &middot; ID: {tcase.patientId}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="flex items-center gap-1 text-xs text-slate-400">
                      <Clock className="h-3 w-3" />
                      <span>{getWaitTime(tcase.arrivalTime)}</span>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-700 mb-3">{tcase.chiefComplaint}</p>

                {/* Vitals Row */}
                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center gap-1.5 rounded-lg bg-red-50 px-2.5 py-1.5">
                    <Heart className="h-3.5 w-3.5 text-red-500" />
                    <span className="text-xs font-medium text-red-700">{tcase.vitals.heartRate} bpm</span>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-lg bg-blue-50 px-2.5 py-1.5">
                    <Droplets className="h-3.5 w-3.5 text-blue-500" />
                    <span className="text-xs font-medium text-blue-700">{tcase.vitals.bloodPressure}</span>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-lg bg-orange-50 px-2.5 py-1.5">
                    <Thermometer className="h-3.5 w-3.5 text-orange-500" />
                    <span className="text-xs font-medium text-orange-700">{tcase.vitals.temperature}&deg;C</span>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-lg bg-teal-50 px-2.5 py-1.5">
                    <Activity className="h-3.5 w-3.5 text-teal-500" />
                    <span className="text-xs font-medium text-teal-700">SpO2 {tcase.vitals.oxygenSaturation}%</span>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-lg bg-violet-50 px-2.5 py-1.5">
                    <Wind className="h-3.5 w-3.5 text-violet-500" />
                    <span className="text-xs font-medium text-violet-700">RR {tcase.vitals.respiratoryRate}</span>
                  </div>
                </div>

                {/* Assigned Doctor */}
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="bg-teal-100 text-[9px] font-medium text-teal-700">
                        {getDoctorAvatar(tcase.assignedDoctorId)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-slate-600">
                      {getDoctorName(tcase.assignedDoctorId)}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 italic">{tcase.notes}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Case Detail Dialog with AI Assessment */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg max-h-[85vh] overflow-y-auto">
          {selectedCase && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  Case Details
                  <Badge className={`text-[10px] ${severityColor(selectedCase.severity)}`}>
                    {severityLabel(selectedCase.severity)}
                  </Badge>
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-4 pt-2">
                {/* Patient Info */}
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">
                      {getPatientName(selectedCase.patientId)}
                    </p>
                    <p className="text-xs text-slate-500">
                      {getPatient(selectedCase.patientId)?.age}y &middot;{" "}
                      {getPatient(selectedCase.patientId)?.gender} &middot;{" "}
                      {getPatient(selectedCase.patientId)?.bloodType}
                    </p>
                  </div>
                </div>

                {/* Chief Complaint */}
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-xs text-slate-500 mb-1">Chief Complaint</p>
                  <p className="text-sm text-slate-800">{selectedCase.chiefComplaint}</p>
                </div>

                {/* Vitals Grid */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-lg bg-red-50 p-2.5 text-center">
                    <Heart className="h-4 w-4 text-red-500 mx-auto mb-1" />
                    <p className="text-sm font-bold text-red-700">{selectedCase.vitals.heartRate}</p>
                    <p className="text-[10px] text-red-500">Heart Rate</p>
                  </div>
                  <div className="rounded-lg bg-blue-50 p-2.5 text-center">
                    <Droplets className="h-4 w-4 text-blue-500 mx-auto mb-1" />
                    <p className="text-sm font-bold text-blue-700">{selectedCase.vitals.bloodPressure}</p>
                    <p className="text-[10px] text-blue-500">Blood Pressure</p>
                  </div>
                  <div className="rounded-lg bg-orange-50 p-2.5 text-center">
                    <Thermometer className="h-4 w-4 text-orange-500 mx-auto mb-1" />
                    <p className="text-sm font-bold text-orange-700">{selectedCase.vitals.temperature}&deg;C</p>
                    <p className="text-[10px] text-orange-500">Temperature</p>
                  </div>
                  <div className="rounded-lg bg-teal-50 p-2.5 text-center">
                    <Activity className="h-4 w-4 text-teal-500 mx-auto mb-1" />
                    <p className="text-sm font-bold text-teal-700">{selectedCase.vitals.oxygenSaturation}%</p>
                    <p className="text-[10px] text-teal-500">SpO2</p>
                  </div>
                  <div className="rounded-lg bg-violet-50 p-2.5 text-center">
                    <Wind className="h-4 w-4 text-violet-500 mx-auto mb-1" />
                    <p className="text-sm font-bold text-violet-700">{selectedCase.vitals.respiratoryRate}</p>
                    <p className="text-[10px] text-violet-500">Resp Rate</p>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-2.5 text-center">
                    <Clock className="h-4 w-4 text-slate-500 mx-auto mb-1" />
                    <p className="text-sm font-bold text-slate-700">{getWaitTime(selectedCase.arrivalTime)}</p>
                    <p className="text-[10px] text-slate-500">Wait Time</p>
                  </div>
                </div>

                <Separator />

                {/* AI Assessment */}
                {assessment && (
                  <div className="rounded-xl border border-violet-200 bg-gradient-to-br from-violet-50/50 to-indigo-50/30 p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 text-white">
                        <Brain className="h-3.5 w-3.5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">AI Assessment</p>
                        <p className="text-[10px] text-slate-500">Automated severity analysis</p>
                      </div>
                      <Badge className={`ml-auto text-[10px] ${severityColor(assessment.recommendedSeverity)}`}>
                        Recommends: {severityLabel(assessment.recommendedSeverity)}
                      </Badge>
                    </div>

                    <p className="text-xs text-slate-700 leading-relaxed mb-3">
                      {assessment.reasoning}
                    </p>

                    <div className="mb-3">
                      <p className="text-[11px] font-semibold text-slate-600 mb-1.5">Risk Factors:</p>
                      <div className="space-y-1">
                        {assessment.riskFactors.map((rf, i) => (
                          <div key={i} className="flex items-start gap-1.5">
                            <XCircle className="h-3 w-3 text-red-400 mt-0.5 shrink-0" />
                            <span className="text-[11px] text-slate-600">{rf}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-[11px] font-semibold text-slate-600 mb-1.5">Suggested Actions:</p>
                      <div className="space-y-1">
                        {assessment.suggestedActions.map((sa, i) => (
                          <div key={i} className="flex items-start gap-1.5">
                            <ArrowUpRight className="h-3 w-3 text-teal-500 mt-0.5 shrink-0" />
                            <span className="text-[11px] text-slate-600">{sa}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Button size="sm" className="flex-1 bg-gradient-to-r from-teal-600 to-teal-700">
                    Assign Doctor
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    Update Status
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50">
                    Escalate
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
