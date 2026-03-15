# Code Cure — Unified Health Tech Platform Design

## Overview

A single Next.js application serving both hospital staff and patients, covering all 5 hackathon problem tracks: Patient Scheduling, Medication Adherence, Telehealth Accessibility, Clinical Data & Reporting, and ER Triage Support.

All data is mock (JSON files with realistic hospital data). The README describes full production architecture.

## Architecture

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS + shadcn/ui
- **Data:** Mock JSON files in `/data/`
- **Routing:** Role-based (`/staff/*` and `/patient/*`)
- **State:** React context for role switching, local state per module

## Route Structure

```
/ → Landing with role selection (Staff / Patient)
/staff/dashboard → Overview: today's stats, alerts, quick actions
/staff/scheduling → Calendar view, AI slot suggestions, no-show flags
/staff/triage → ER queue, severity scoring, drag-to-reorder
/staff/reports → Auto-generated reports, PDF export
/staff/medications → Patient compliance overview, flagged patients
/patient/dashboard → Upcoming appointments, med reminders, health summary
/patient/appointments → Book/reschedule, see wait times
/patient/medications → Daily dose checklist, streak tracker, refill alerts
/patient/telehealth → Join consultation, queue status
/patient/reports → Personal health summary
```

## Mock Data Schema

### Patients
- id, name, age, gender, bloodType, phone, email, emergencyContact
- conditions[], allergies[], insurance

### Doctors
- id, name, specialty, department, availability[], rating

### Appointments
- id, patientId, doctorId, date, time, duration, status, type (in-person/telehealth), notes

### Medications
- id, patientId, name, dosage, frequency, times[], adherenceLog[], refillDate

### Triage Cases
- id, patientId, severity (1-5), chiefComplaint, vitals{}, arrivalTime, status, assignedDoctor

### Reports
- id, type, dateRange, generatedAt, data{}

## Module Details

### 1. Scheduling
- **Staff:** Weekly/daily calendar, color-coded by department. AI suggestions panel showing optimal slots. No-show risk indicators.
- **Patient:** Available slots grid, doctor selection, booking confirmation. Upcoming appointments list.

### 2. Medication Adherence
- **Staff:** Table of patients sorted by adherence rate. Red/yellow/green indicators. Click to see individual history.
- **Patient:** Today's medications checklist with check-off. Weekly streak visualization. Refill countdown alerts.

### 3. Telehealth
- **Staff:** Active consultations list, waiting room queue, start/end session controls.
- **Patient:** Join waiting room button, position in queue, mock video interface with chat.

### 4. Clinical Reporting
- **Staff:** Report generator with date range and type filters. Preview and export to PDF. Charts for trends.
- **Patient:** Personal health summary card with vitals history.

### 5. ER Triage
- **Staff:** Live queue sorted by severity. Color-coded cards (red/orange/yellow/green/blue). Drag to reorder. Auto-severity scoring from vitals.
- **Patient:** Check-in status tracker, estimated wait time, current position.

## UI Design Principles

- Dark sidebar navigation with teal accent (consistent with hackathon branding)
- Staff views use data-dense layouts (tables, grids, charts)
- Patient views use friendly, accessible layouts (large text, clear CTAs)
- shadcn/ui components throughout for consistency
- Responsive but optimized for desktop (staff) and mobile (patient)
