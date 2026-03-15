"use client";

import { useState } from "react";
import { patients, appointments, medications } from "@/data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  BarChart3,
  FileText,
  Download,
  Plus,
  TrendingUp,
  TrendingDown,
  Calendar,
  ChevronRight,
} from "lucide-react";

// ---------- Mock report data ----------
interface Report {
  id: string;
  title: string;
  type: ReportType;
  dateFrom: string;
  dateTo: string;
  generatedAt: string;
  summary: string;
  metrics: Metric[];
  departmentData: { name: string; value: number }[];
  dailyVolume: { day: string; value: number }[];
}

type ReportType =
  | "Compliance"
  | "Operational"
  | "Patient Summary"
  | "Financial"
  | "Quality";

interface Metric {
  label: string;
  value: string;
  change: number;
}

const reportTypes: ReportType[] = [
  "Compliance",
  "Operational",
  "Patient Summary",
  "Financial",
  "Quality",
];

const badgeVariant: Record<ReportType, string> = {
  Compliance: "bg-blue-100 text-blue-700",
  Operational: "bg-amber-100 text-amber-700",
  "Patient Summary": "bg-teal-100 text-teal-700",
  Financial: "bg-purple-100 text-purple-700",
  Quality: "bg-emerald-100 text-emerald-700",
};

const mockReports: Report[] = [
  {
    id: "R001",
    title: "Monthly Compliance Overview",
    type: "Compliance",
    dateFrom: "2026-02-01",
    dateTo: "2026-02-28",
    generatedAt: "2026-03-01T09:00:00",
    summary:
      "Overall compliance rate remained above the 95% threshold across all departments. Medication documentation compliance improved by 3% compared to the previous month. Two minor policy deviations were identified in the Emergency department and have been addressed through additional staff training.",
    metrics: [
      { label: "Overall Compliance", value: "97.2%", change: 1.4 },
      { label: "Documentation Rate", value: "98.5%", change: 3.0 },
      { label: "Policy Deviations", value: "2", change: -60 },
      { label: "Training Completion", value: "94%", change: 2.1 },
      { label: "Audit Score", value: "A+", change: 0 },
    ],
    departmentData: [
      { name: "Cardiac Sciences", value: 85 },
      { name: "Neurosciences", value: 72 },
      { name: "Orthopedics", value: 58 },
      { name: "Internal Medicine", value: 95 },
      { name: "Child Health", value: 44 },
      { name: "Behavioral Health", value: 63 },
    ],
    dailyVolume: [
      { day: "Mon", value: 42 },
      { day: "Tue", value: 38 },
      { day: "Wed", value: 55 },
      { day: "Thu", value: 47 },
      { day: "Fri", value: 60 },
      { day: "Sat", value: 25 },
      { day: "Sun", value: 12 },
    ],
  },
  {
    id: "R002",
    title: "Operational Efficiency Report",
    type: "Operational",
    dateFrom: "2026-03-01",
    dateTo: "2026-03-14",
    generatedAt: "2026-03-14T17:30:00",
    summary:
      "Appointment utilisation stands at 88% with an average wait time of 12 minutes. Telehealth sessions accounted for 28% of all consultations, continuing the upward trend. No-show rate decreased to 4.2%, attributed to the new automated reminder system.",
    metrics: [
      { label: "Utilisation Rate", value: "88%", change: 5.2 },
      { label: "Avg Wait Time", value: "12 min", change: -8.3 },
      { label: "No-Show Rate", value: "4.2%", change: -1.8 },
      { label: "Telehealth Share", value: "28%", change: 6.0 },
      { label: "Staff Productivity", value: "92%", change: 2.5 },
    ],
    departmentData: [
      { name: "Cardiac Sciences", value: 78 },
      { name: "Neurosciences", value: 65 },
      { name: "Orthopedics", value: 50 },
      { name: "Internal Medicine", value: 92 },
      { name: "Child Health", value: 40 },
      { name: "Dermatology", value: 35 },
    ],
    dailyVolume: [
      { day: "Mon", value: 50 },
      { day: "Tue", value: 44 },
      { day: "Wed", value: 62 },
      { day: "Thu", value: 53 },
      { day: "Fri", value: 58 },
      { day: "Sat", value: 20 },
      { day: "Sun", value: 8 },
    ],
  },
  {
    id: "R003",
    title: "Q1 Quality Metrics",
    type: "Quality",
    dateFrom: "2026-01-01",
    dateTo: "2026-03-14",
    generatedAt: "2026-03-14T10:15:00",
    summary:
      "Patient satisfaction score averaged 4.6/5.0 across all departments. Readmission rates held steady at 3.1%. Medication adherence tracking shows 89% of patients maintaining prescribed schedules. Quality improvement initiatives reduced average treatment turnaround by 15%.",
    metrics: [
      { label: "Patient Satisfaction", value: "4.6/5.0", change: 0.3 },
      { label: "Readmission Rate", value: "3.1%", change: -0.5 },
      { label: "Med Adherence", value: "89%", change: 4.2 },
      { label: "Avg Turnaround", value: "2.3 days", change: -15 },
      { label: "Incident Reports", value: "7", change: -22 },
    ],
    departmentData: [
      { name: "Cardiac Sciences", value: 90 },
      { name: "Neurosciences", value: 82 },
      { name: "Orthopedics", value: 70 },
      { name: "Internal Medicine", value: 88 },
      { name: "Emergency & Trauma", value: 95 },
      { name: "Behavioral Health", value: 75 },
    ],
    dailyVolume: [
      { day: "Mon", value: 45 },
      { day: "Tue", value: 52 },
      { day: "Wed", value: 48 },
      { day: "Thu", value: 56 },
      { day: "Fri", value: 51 },
      { day: "Sat", value: 22 },
      { day: "Sun", value: 10 },
    ],
  },
];

// ---------- Component ----------
export default function StaffReportsPage() {
  const [selectedType, setSelectedType] = useState<ReportType | "">("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [reports, setReports] = useState<Report[]>(mockReports);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  // Derive live stats from mock data
  const totalPatients = patients.length;
  const totalAppointments = appointments.length;
  const completedAppointments = appointments.filter(
    (a) => a.status === "completed"
  ).length;
  const avgAdherence = Math.round(
    medications.reduce((sum, m) => {
      const taken = m.adherenceLog.filter((l) => l.taken).length;
      return sum + (taken / m.adherenceLog.length) * 100;
    }, 0) / medications.length
  );

  const handleGenerate = () => {
    const newReport: Report = {
      id: `R${String(reports.length + 1).padStart(3, "0")}`,
      title: `${selectedType || "General"} Report`,
      type: (selectedType as ReportType) || "Operational",
      dateFrom: dateFrom || "2026-03-01",
      dateTo: dateTo || "2026-03-15",
      generatedAt: new Date().toISOString(),
      summary: `Auto-generated ${selectedType || "general"} report covering ${totalPatients} patients with ${totalAppointments} appointments (${completedAppointments} completed). Average medication adherence across the platform is ${avgAdherence}%. This report was generated on demand and reflects the latest data available in the system.`,
      metrics: [
        { label: "Total Patients", value: String(totalPatients), change: 8.3 },
        {
          label: "Appointments",
          value: String(totalAppointments),
          change: 12.0,
        },
        {
          label: "Completion Rate",
          value: `${Math.round((completedAppointments / totalAppointments) * 100)}%`,
          change: 3.5,
        },
        {
          label: "Med Adherence",
          value: `${avgAdherence}%`,
          change: 2.1,
        },
        { label: "Active Meds", value: String(medications.length), change: 0 },
      ],
      departmentData: [
        { name: "Cardiac Sciences", value: 82 },
        { name: "Neurosciences", value: 68 },
        { name: "Orthopedics", value: 55 },
        { name: "Internal Medicine", value: 90 },
        { name: "Child Health", value: 38 },
        { name: "Dermatology", value: 30 },
      ],
      dailyVolume: [
        { day: "Mon", value: 48 },
        { day: "Tue", value: 41 },
        { day: "Wed", value: 58 },
        { day: "Thu", value: 50 },
        { day: "Fri", value: 55 },
        { day: "Sat", value: 22 },
        { day: "Sun", value: 10 },
      ],
    };
    setReports((prev) => [newReport, ...prev]);
  };

  const handleExport = (format: "PDF" | "CSV") => {
    alert(`${format} export started. The file will download shortly.`);
  };

  const maxDeptValue = selectedReport
    ? Math.max(...selectedReport.departmentData.map((d) => d.value))
    : 0;
  const maxDailyValue = selectedReport
    ? Math.max(...selectedReport.dailyVolume.map((d) => d.value))
    : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Clinical Reports
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Generate, view, and export clinical and operational reports.
          </p>
        </div>
        <Button
          className="gap-2 bg-teal-600 text-white hover:bg-teal-700"
          onClick={() => {
            setSelectedType("");
            setDateFrom("");
            setDateTo("");
          }}
        >
          <Plus className="size-4" />
          Generate New Report
        </Button>
      </div>

      {/* Filters bar */}
      <Card className="border-slate-200 bg-white">
        <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium text-slate-600">
              Report Type
            </Label>
            <Select
              value={selectedType}
              onValueChange={(val) => setSelectedType(val as ReportType)}
            >
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {reportTypes.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium text-slate-600">From</Label>
            <Input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="w-44"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium text-slate-600">To</Label>
            <Input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="w-44"
            />
          </div>

          <Button
            className="gap-2 bg-teal-600 text-white hover:bg-teal-700"
            onClick={handleGenerate}
          >
            <BarChart3 className="size-4" />
            Generate
          </Button>
        </CardContent>
      </Card>

      {/* Reports list */}
      <div>
        <h2 className="mb-3 text-lg font-medium text-slate-800">
          Generated Reports
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {reports.map((report) => (
            <Card
              key={report.id}
              className="cursor-pointer border-slate-200 bg-white transition-all hover:border-teal-300 hover:shadow-md"
              onClick={() => {
                setSelectedReport(report);
                setDialogOpen(true);
              }}
            >
              <CardContent className="p-4">
                <div className="mb-3 flex items-start justify-between">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-slate-100">
                    <FileText className="size-5 text-slate-600" />
                  </div>
                  <Badge
                    className={`text-xs font-medium ${badgeVariant[report.type]}`}
                  >
                    {report.type}
                  </Badge>
                </div>
                <h3 className="mb-1 text-sm font-semibold text-slate-900">
                  {report.title}
                </h3>
                <p className="mb-2 flex items-center gap-1 text-xs text-slate-500">
                  <Calendar className="size-3" />
                  {report.dateFrom} to {report.dateTo}
                </p>
                <p className="text-xs text-slate-400">
                  Generated{" "}
                  {new Date(report.generatedAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
                <div className="mt-3 flex items-center gap-1 text-xs font-medium text-teal-600">
                  View Details <ChevronRight className="size-3" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Report detail dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
          {selectedReport && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2">
                  <DialogTitle className="text-lg">
                    {selectedReport.title}
                  </DialogTitle>
                  <Badge
                    className={`text-xs ${badgeVariant[selectedReport.type]}`}
                  >
                    {selectedReport.type}
                  </Badge>
                </div>
                <DialogDescription>
                  {selectedReport.dateFrom} to {selectedReport.dateTo} | Generated{" "}
                  {new Date(selectedReport.generatedAt).toLocaleString("en-IN")}
                </DialogDescription>
              </DialogHeader>

              <Separator />

              {/* Key Metrics */}
              <div>
                <h3 className="mb-3 text-sm font-semibold text-slate-700">
                  Key Metrics
                </h3>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                  {selectedReport.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-lg border border-slate-200 bg-slate-50 p-3"
                    >
                      <p className="text-lg font-bold text-slate-900">
                        {m.value}
                      </p>
                      <p className="text-xs text-slate-500">{m.label}</p>
                      {m.change !== 0 && (
                        <div
                          className={`mt-1 flex items-center gap-0.5 text-xs font-medium ${
                            m.change > 0
                              ? "text-emerald-600"
                              : "text-red-500"
                          }`}
                        >
                          {m.change > 0 ? (
                            <TrendingUp className="size-3" />
                          ) : (
                            <TrendingDown className="size-3" />
                          )}
                          {m.change > 0 ? "+" : ""}
                          {m.change}%
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Charts */}
              <div className="grid gap-6 md:grid-cols-2">
                {/* Horizontal bar chart: Appointments by Department */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold text-slate-700">
                    Appointments by Department
                  </h3>
                  <div className="space-y-2.5">
                    {selectedReport.departmentData.map((d) => (
                      <div key={d.name}>
                        <div className="mb-1 flex items-center justify-between text-xs">
                          <span className="text-slate-600">{d.name}</span>
                          <span className="font-medium text-slate-900">
                            {d.value}
                          </span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-teal-500 transition-all duration-500"
                            style={{
                              width: `${(d.value / maxDeptValue) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Vertical bar chart: Patient Volume Trend */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold text-slate-700">
                    Patient Volume Trend (7 days)
                  </h3>
                  <div className="flex items-end gap-2" style={{ height: 160 }}>
                    {selectedReport.dailyVolume.map((d) => (
                      <div
                        key={d.day}
                        className="flex flex-1 flex-col items-center gap-1"
                      >
                        <span className="text-[10px] font-medium text-slate-600">
                          {d.value}
                        </span>
                        <div
                          className="w-full rounded-t-md bg-teal-500 transition-all duration-500"
                          style={{
                            height: `${(d.value / maxDailyValue) * 130}px`,
                          }}
                        />
                        <span className="text-[10px] text-slate-500">
                          {d.day}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <Separator />

              {/* Summary */}
              <div>
                <h3 className="mb-2 text-sm font-semibold text-slate-700">
                  Summary
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {selectedReport.summary}
                </p>
              </div>

              {/* Data table preview */}
              <div>
                <h3 className="mb-2 text-sm font-semibold text-slate-700">
                  Department Breakdown
                </h3>
                <div className="overflow-hidden rounded-lg border border-slate-200">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-slate-50">
                        <TableHead className="text-xs">Department</TableHead>
                        <TableHead className="text-right text-xs">
                          Appointments
                        </TableHead>
                        <TableHead className="text-right text-xs">
                          Share
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedReport.departmentData.map((d) => {
                        const total = selectedReport.departmentData.reduce(
                          (s, x) => s + x.value,
                          0
                        );
                        return (
                          <TableRow key={d.name}>
                            <TableCell className="text-sm font-medium text-slate-700">
                              {d.name}
                            </TableCell>
                            <TableCell className="text-right text-sm">
                              {d.value}
                            </TableCell>
                            <TableCell className="text-right text-sm text-slate-500">
                              {Math.round((d.value / total) * 100)}%
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              </div>

              <Separator />

              {/* Export buttons */}
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="gap-2"
                  onClick={() => handleExport("PDF")}
                >
                  <Download className="size-4" />
                  Export PDF
                </Button>
                <Button
                  variant="outline"
                  className="gap-2"
                  onClick={() => handleExport("CSV")}
                >
                  <Download className="size-4" />
                  Export CSV
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
