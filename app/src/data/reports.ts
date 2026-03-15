export interface ReportMetric {
  label: string;
  value: string | number;
  change: string;
}

export interface Report {
  id: string;
  title: string;
  type:
    | "compliance"
    | "operational"
    | "patient-summary"
    | "financial"
    | "quality";
  dateRange: {
    start: string;
    end: string;
  };
  generatedAt: string;
  summary: string;
  metrics: ReportMetric[];
}

export const reports: Report[] = [
  {
    id: "R001",
    title: "Monthly Compliance Report - February 2026",
    type: "compliance",
    dateRange: {
      start: "2026-02-01",
      end: "2026-02-28",
    },
    generatedAt: "2026-03-02T10:00:00Z",
    summary:
      "Overall compliance rate improved by 3% compared to January. Documentation completeness is at 94%. Two minor audit findings related to consent form timeliness have been addressed.",
    metrics: [
      { label: "Overall Compliance Rate", value: "94%", change: "+3%" },
      { label: "Documentation Completeness", value: "94%", change: "+2%" },
      { label: "Consent Form Timeliness", value: "89%", change: "+5%" },
      { label: "Audit Findings", value: 2, change: "-60%" },
      { label: "Staff Training Completion", value: "97%", change: "+1%" },
    ],
  },
  {
    id: "R002",
    title: "Operational Efficiency Report - Q1 2026",
    type: "operational",
    dateRange: {
      start: "2026-01-01",
      end: "2026-03-15",
    },
    generatedAt: "2026-03-15T08:00:00Z",
    summary:
      "Emergency department wait times reduced by 12 minutes on average. Bed occupancy remains high at 87%. Telehealth appointments have grown 18% quarter-over-quarter, reducing in-person bottlenecks.",
    metrics: [
      { label: "Avg ED Wait Time", value: "23 min", change: "-34%" },
      { label: "Bed Occupancy Rate", value: "87%", change: "+2%" },
      { label: "Telehealth Appointments", value: 342, change: "+18%" },
      { label: "Patient Throughput", value: "1,247", change: "+8%" },
      { label: "No-Show Rate", value: "6.2%", change: "-1.5%" },
    ],
  },
  {
    id: "R003",
    title: "Patient Outcomes Summary - February 2026",
    type: "patient-summary",
    dateRange: {
      start: "2026-02-01",
      end: "2026-02-28",
    },
    generatedAt: "2026-03-03T14:30:00Z",
    summary:
      "Patient satisfaction scores rose to 4.6/5. Readmission rate within 30 days held steady at 4.8%. Medication adherence across chronic disease patients improved to 86%, driven by the new reminder system.",
    metrics: [
      { label: "Patient Satisfaction", value: "4.6/5", change: "+0.2" },
      { label: "30-Day Readmission Rate", value: "4.8%", change: "-0.3%" },
      { label: "Medication Adherence", value: "86%", change: "+5%" },
      { label: "Avg Length of Stay", value: "3.2 days", change: "-8%" },
      { label: "Discharge Follow-up Rate", value: "91%", change: "+4%" },
    ],
  },
  {
    id: "R004",
    title: "Financial Performance Report - February 2026",
    type: "financial",
    dateRange: {
      start: "2026-02-01",
      end: "2026-02-28",
    },
    generatedAt: "2026-03-05T09:00:00Z",
    summary:
      "Revenue increased 6% month-over-month. Insurance claim denial rate decreased to 3.1%. Outstanding receivables aged over 90 days reduced by 15%. Telehealth revenue now comprises 12% of total revenue.",
    metrics: [
      { label: "Total Revenue", value: "Rs. 2.4 Cr", change: "+6%" },
      { label: "Claim Denial Rate", value: "3.1%", change: "-1.2%" },
      { label: "Outstanding Receivables (90+ days)", value: "Rs. 18.5L", change: "-15%" },
      { label: "Cost per Patient Visit", value: "Rs. 1,850", change: "-3%" },
      { label: "Telehealth Revenue Share", value: "12%", change: "+2%" },
    ],
  },
  {
    id: "R005",
    title: "Quality of Care Report - Q1 2026",
    type: "quality",
    dateRange: {
      start: "2026-01-01",
      end: "2026-03-15",
    },
    generatedAt: "2026-03-15T11:00:00Z",
    summary:
      "Hospital-acquired infection rate dropped to 0.8%, well below the national benchmark of 1.5%. Hand hygiene compliance audits show 96% adherence. Mortality rate for critical care patients decreased by 0.5%.",
    metrics: [
      { label: "Hospital-Acquired Infection Rate", value: "0.8%", change: "-0.4%" },
      { label: "Hand Hygiene Compliance", value: "96%", change: "+3%" },
      { label: "Critical Care Mortality Rate", value: "2.1%", change: "-0.5%" },
      { label: "Surgical Site Infection Rate", value: "1.2%", change: "-0.3%" },
      { label: "Falls per 1000 Patient Days", value: 1.8, change: "-12%" },
    ],
  },
];
