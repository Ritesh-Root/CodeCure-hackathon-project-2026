export interface Vitals {
  heartRate: number;
  bloodPressure: string;
  temperature: number;
  oxygenSaturation: number;
  respiratoryRate: number;
}

export interface TriageCase {
  id: string;
  patientId: string;
  severity: 1 | 2 | 3 | 4 | 5;
  chiefComplaint: string;
  vitals: Vitals;
  arrivalTime: string;
  status: "waiting" | "in-treatment" | "discharged" | "admitted";
  assignedDoctorId: string | null;
  notes: string;
}

export interface AIAssessment {
  caseId: string;
  recommendedSeverity: 1 | 2 | 3 | 4 | 5;
  reasoning: string;
  riskFactors: string[];
  suggestedActions: string[];
}

export const triageCases: TriageCase[] = [
  {
    id: "T001",
    patientId: "P003",
    severity: 1,
    chiefComplaint: "Severe chest pain radiating to left arm, diaphoresis",
    vitals: {
      heartRate: 110,
      bloodPressure: "180/110",
      temperature: 37.2,
      oxygenSaturation: 92,
      respiratoryRate: 24,
    },
    arrivalTime: "2026-03-15T06:15:00Z",
    status: "in-treatment",
    assignedDoctorId: "D001",
    notes: "History of CAD. ECG ordered stat.",
  },
  {
    id: "T002",
    patientId: "P005",
    severity: 2,
    chiefComplaint: "Acute shortness of breath with wheezing, history of COPD",
    vitals: {
      heartRate: 98,
      bloodPressure: "145/90",
      temperature: 37.8,
      oxygenSaturation: 88,
      respiratoryRate: 28,
    },
    arrivalTime: "2026-03-15T07:30:00Z",
    status: "in-treatment",
    assignedDoctorId: "D008",
    notes: "Known COPD patient. Nebulizer started.",
  },
  {
    id: "T003",
    patientId: "P002",
    severity: 3,
    chiefComplaint: "Persistent asthma attack not responding to home nebulizer",
    vitals: {
      heartRate: 88,
      bloodPressure: "125/80",
      temperature: 37.0,
      oxygenSaturation: 94,
      respiratoryRate: 22,
    },
    arrivalTime: "2026-03-15T08:45:00Z",
    status: "waiting",
    assignedDoctorId: null,
    notes: "Home nebulizer used 3 times without relief.",
  },
  {
    id: "T004",
    patientId: "P011",
    severity: 2,
    chiefComplaint: "Sudden onset tremor worsening, difficulty walking, fall at home",
    vitals: {
      heartRate: 82,
      bloodPressure: "150/88",
      temperature: 36.8,
      oxygenSaturation: 96,
      respiratoryRate: 18,
    },
    arrivalTime: "2026-03-15T09:10:00Z",
    status: "in-treatment",
    assignedDoctorId: "D002",
    notes: "Parkinson's patient. Assess for head injury from fall.",
  },
  {
    id: "T005",
    patientId: "P007",
    severity: 3,
    chiefComplaint: "High fever (39.5C) with rash and vomiting for 2 days",
    vitals: {
      heartRate: 120,
      bloodPressure: "100/65",
      temperature: 39.5,
      oxygenSaturation: 97,
      respiratoryRate: 20,
    },
    arrivalTime: "2026-03-15T09:45:00Z",
    status: "waiting",
    assignedDoctorId: "D004",
    notes: "Pediatric patient. Known asthma. Allergies: peanuts, eggs.",
  },
  {
    id: "T006",
    patientId: "P008",
    severity: 4,
    chiefComplaint: "Severe joint swelling and pain in both hands, difficulty gripping",
    vitals: {
      heartRate: 76,
      bloodPressure: "120/78",
      temperature: 37.1,
      oxygenSaturation: 98,
      respiratoryRate: 16,
    },
    arrivalTime: "2026-03-15T10:20:00Z",
    status: "waiting",
    assignedDoctorId: null,
    notes: "RA flare-up suspected. Pain score 7/10.",
  },
  {
    id: "T007",
    patientId: "P004",
    severity: 3,
    chiefComplaint: "Worst headache of life, sudden onset, photophobia",
    vitals: {
      heartRate: 92,
      bloodPressure: "135/85",
      temperature: 37.3,
      oxygenSaturation: 98,
      respiratoryRate: 17,
    },
    arrivalTime: "2026-03-15T10:55:00Z",
    status: "waiting",
    assignedDoctorId: null,
    notes: "Rule out subarachnoid hemorrhage. Migraine history.",
  },
  {
    id: "T008",
    patientId: "P009",
    severity: 2,
    chiefComplaint: "Altered mental status, blood sugar 45 mg/dL, confusion",
    vitals: {
      heartRate: 105,
      bloodPressure: "100/60",
      temperature: 36.5,
      oxygenSaturation: 95,
      respiratoryRate: 20,
    },
    arrivalTime: "2026-03-15T11:30:00Z",
    status: "in-treatment",
    assignedDoctorId: "D008",
    notes: "Type 2 Diabetes + CKD Stage 3. IV dextrose administered.",
  },
  {
    id: "T009",
    patientId: "P010",
    severity: 5,
    chiefComplaint: "Mild dizziness and fatigue, missed iron supplements",
    vitals: {
      heartRate: 78,
      bloodPressure: "110/70",
      temperature: 36.9,
      oxygenSaturation: 99,
      respiratoryRate: 15,
    },
    arrivalTime: "2026-03-15T12:00:00Z",
    status: "discharged",
    assignedDoctorId: "D005",
    notes: "Stable. Advised to resume iron supplements. Discharged.",
  },
  {
    id: "T010",
    patientId: "P012",
    severity: 4,
    chiefComplaint: "Panic attack with palpitations and hyperventilation",
    vitals: {
      heartRate: 115,
      bloodPressure: "140/88",
      temperature: 37.0,
      oxygenSaturation: 99,
      respiratoryRate: 26,
    },
    arrivalTime: "2026-03-15T12:30:00Z",
    status: "waiting",
    assignedDoctorId: "D007",
    notes: "History of anxiety disorder and depression.",
  },
];

export const aiAssessments: AIAssessment[] = [
  {
    caseId: "T001",
    recommendedSeverity: 1,
    reasoning:
      "Patient presents with classic acute coronary syndrome symptoms: chest pain radiating to left arm with diaphoresis. Combined with history of coronary artery disease, elevated heart rate, hypertension, and reduced O2 saturation, this requires immediate intervention.",
    riskFactors: [
      "History of coronary artery disease",
      "Age 58 — elevated cardiac risk",
      "Hypertension (180/110 mmHg)",
      "Reduced oxygen saturation (92%)",
      "Tachycardia (110 bpm)",
    ],
    suggestedActions: [
      "Immediate 12-lead ECG",
      "Troponin levels stat",
      "Administer aspirin 325mg if no contraindications",
      "IV access and continuous monitoring",
      "Cardiology consult — possible cath lab activation",
    ],
  },
  {
    caseId: "T002",
    recommendedSeverity: 2,
    reasoning:
      "Acute respiratory distress in a patient with known COPD. O2 saturation at 88% with tachypnea (RR 28) indicates significant hypoxemia. Requires urgent stabilization.",
    riskFactors: [
      "Known COPD with atrial fibrillation",
      "Severe hypoxemia (SpO2 88%)",
      "Tachypnea (RR 28)",
      "Elevated heart rate (98 bpm)",
      "Age 63 — higher complication risk",
    ],
    suggestedActions: [
      "Continuous pulse oximetry",
      "ABG analysis",
      "Chest X-ray",
      "Bronchodilator therapy",
      "Consider BiPAP if not improving",
    ],
  },
  {
    caseId: "T003",
    recommendedSeverity: 2,
    reasoning:
      "Refractory asthma attack in a young patient not responding to home treatment. SpO2 at 94% with tachypnea warrants closer monitoring. Consider upgrading if no improvement after ED bronchodilator.",
    riskFactors: [
      "Known asthma with current exacerbation",
      "Failed home nebulizer treatment",
      "Borderline oxygen saturation (94%)",
      "Tachypnea (RR 22)",
      "Drug allergies — sulfa drugs",
    ],
    suggestedActions: [
      "Continuous SpO2 monitoring",
      "IV magnesium sulfate if severe",
      "Serial peak flow measurements",
      "Systemic corticosteroids",
      "Prepare for potential intubation if deteriorating",
    ],
  },
  {
    caseId: "T004",
    recommendedSeverity: 2,
    reasoning:
      "Elderly patient with Parkinson's disease presenting after a fall with worsening neurological symptoms. Must rule out intracranial hemorrhage and fractures. High fall-risk population.",
    riskFactors: [
      "Age 70 — high fall-risk",
      "Parkinson's disease — baseline neurological impairment",
      "Fall with potential head injury",
      "Hypertension (150/88)",
      "Multiple comorbidities (osteoarthritis, hypertension)",
    ],
    suggestedActions: [
      "CT head without contrast — stat",
      "C-spine and hip X-rays",
      "Full neurological examination",
      "Fall risk assessment",
      "Neurology consult",
    ],
  },
  {
    caseId: "T005",
    recommendedSeverity: 3,
    reasoning:
      "Pediatric patient with high fever, rash, and vomiting. Tachycardia likely fever-related but children can deteriorate quickly. Need to rule out meningitis and sepsis.",
    riskFactors: [
      "Pediatric patient (age 8)",
      "High fever (39.5C) for 2 days",
      "Rash with fever — rule out meningococcal disease",
      "Tachycardia (120 bpm)",
      "Known childhood asthma",
    ],
    suggestedActions: [
      "Blood cultures and CBC stat",
      "Assess for meningeal signs",
      "Antipyretic administration",
      "IV access and fluid resuscitation",
      "Pediatric infectious disease consult if rash concerning",
    ],
  },
  {
    caseId: "T006",
    recommendedSeverity: 4,
    reasoning:
      "Rheumatoid arthritis flare with functional impairment. Vitals are stable. Low-grade fever warrants ruling out septic arthritis, but overall presentation suggests inflammatory flare.",
    riskFactors: [
      "Known rheumatoid arthritis",
      "Low-grade fever — rule out septic joint",
      "Functional impairment (difficulty gripping)",
      "Methotrexate allergy limits treatment options",
    ],
    suggestedActions: [
      "Inflammatory markers (CRP, ESR)",
      "Joint aspiration if infection suspected",
      "Pain management (NSAIDs or steroids)",
      "Rheumatology consult",
      "X-ray of hands",
    ],
  },
  {
    caseId: "T007",
    recommendedSeverity: 2,
    reasoning:
      "Thunderclap headache ('worst headache of life') with sudden onset requires urgent evaluation to rule out subarachnoid hemorrhage. Despite stable vitals, this presentation warrants upgrade consideration.",
    riskFactors: [
      "Sudden onset 'worst headache of life' — red flag",
      "Photophobia — meningeal irritation sign",
      "Age 27 — SAH can occur in young adults",
      "Mild hypertension (135/85)",
    ],
    suggestedActions: [
      "Urgent CT head without contrast",
      "If CT negative — lumbar puncture",
      "Neurology consult — stat",
      "Continuous neuro monitoring",
      "Analgesia and antiemetic",
    ],
  },
  {
    caseId: "T008",
    recommendedSeverity: 2,
    reasoning:
      "Severe hypoglycemia (45 mg/dL) with altered mental status in a diabetic patient with CKD. Requires urgent glucose correction and monitoring for recurrence.",
    riskFactors: [
      "Type 2 Diabetes with CKD Stage 3",
      "Severe hypoglycemia (45 mg/dL)",
      "Altered mental status",
      "Tachycardia (105 bpm)",
      "Hypotension (100/60)",
    ],
    suggestedActions: [
      "IV dextrose — repeat as needed",
      "Serial glucose monitoring every 15 min",
      "Review diabetes medications — dose adjustment",
      "Renal function panel",
      "Admit for observation if recurrent hypoglycemia",
    ],
  },
  {
    caseId: "T009",
    recommendedSeverity: 5,
    reasoning:
      "Mild symptoms with stable vitals in a patient who missed supplements. No acute concerns. Appropriate for discharge with outpatient follow-up.",
    riskFactors: [
      "Known iron deficiency anemia",
      "Medication non-compliance",
      "PCOS — ongoing hormonal consideration",
    ],
    suggestedActions: [
      "CBC to confirm hemoglobin level",
      "Resume iron supplementation",
      "Dietary counseling",
      "Follow-up with PCP in 1 week",
      "Return if symptoms worsen",
    ],
  },
  {
    caseId: "T010",
    recommendedSeverity: 4,
    reasoning:
      "Panic attack presentation with stable oxygenation. Tachycardia and hyperventilation are consistent with anxiety. ECG recommended to rule out cardiac cause given palpitations.",
    riskFactors: [
      "History of anxiety disorder and depression",
      "History of insomnia",
      "Tachycardia (115 bpm)",
      "Hyperventilation (RR 26)",
    ],
    suggestedActions: [
      "12-lead ECG to rule out arrhythmia",
      "Anxiolytic if appropriate",
      "Breathing exercises and reassurance",
      "Psychiatric evaluation if recurrent",
      "Safety screening",
    ],
  },
];
