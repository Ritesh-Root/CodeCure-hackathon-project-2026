# Code Cure - Unified Health Tech Platform

A comprehensive healthcare management platform built for the **Code Cure Hackathon**, addressing real-world challenges faced by hospitals and patients. Code Cure bridges the gap between healthcare providers and patients through five integrated modules — scheduling, medication tracking, telehealth, clinical reporting, and ER triage.

## The Problem

Healthcare systems in India face fragmented workflows: scheduling is manual and error-prone, medication non-adherence causes preventable hospitalizations, telehealth access remains limited in rural areas, clinical reporting is time-consuming, and ER triage relies heavily on subjective assessment. These challenges cost lives and resources.

## Our Solution

Code Cure is a **dual-portal platform** — one for hospital staff and one for patients — that unifies five critical healthcare workflows into a single, intelligent system.

### Architecture

```
Code Cure Platform
├── Staff Portal (Hospital Dashboard)
│   ├── Dashboard        — Real-time hospital operations overview
│   ├── Scheduling       — AI-optimized appointment management
│   ├── Medications      — Patient compliance monitoring
│   ├── Triage           — ER queue with AI severity scoring
│   └── Reports          — Auto-generated compliance & financial reports
│
├── Patient Portal
│   ├── Dashboard        — Personal health overview & quick actions
│   ├── Appointments     — Book, reschedule, and track appointments
│   ├── Medications      — Daily dose tracking & adherence streaks
│   ├── Telehealth       — Virtual consultation with chat
│   └── Health Summary   — Vitals history & visit timeline
│
└── Shared Infrastructure
    ├── Role-based access control (staff/patient context)
    ├── Mock API layer (production-ready data models)
    └── Responsive design (mobile-first)
```

## Key Features

### 1. AI-Powered Smart Scheduling
- **No-show prediction** using patient history, demographics, and appointment patterns
- **Optimal slot suggestions** based on doctor availability and historical completion rates
- Weekly calendar view with drag-and-drop scheduling
- Real-time utilization tracking

### 2. Medication Adherence Tracking
- **Staff view**: Cross-patient compliance dashboard with alerts for missed doses
- **Patient view**: Daily medication checklist with 7-day streak visualization
- Refill date tracking and automated reminders
- Adherence analytics by medication and time period

### 3. Telehealth Access
- **Staff view**: Virtual consultation management with session notes, prescriptions, and lab ordering
- **Patient view**: Waiting room with estimated wait times, video session with live chat
- Low-bandwidth optimized interface
- Session recording and post-visit summary

### 4. Clinical Reporting
- Auto-generated compliance, operational, financial, and quality reports
- Real-time metrics with trend indicators
- PDF/CSV export functionality
- NABH and regulatory compliance templates

### 5. ER Triage with AI Assessment
- **Severity auto-scoring** (1-5 scale) based on vitals and chief complaint
- AI-generated risk factor analysis and suggested clinical actions
- Live queue management with status tracking (waiting → in-treatment → discharged)
- Doctor assignment and escalation workflows

## Tech Stack

### Current (Prototype)
- **Framework**: Next.js 16 (App Router, React Server Components)
- **UI**: Tailwind CSS 4 + shadcn/ui (Base UI primitives)
- **Charts**: Recharts
- **Icons**: Lucide React
- **Data**: Mock JSON with TypeScript interfaces
- **State**: React Context API for role management

### Production Roadmap
- **Database**: PostgreSQL with Prisma ORM
- **Auth**: NextAuth.js with role-based access (RBAC)
- **Real-time**: WebSockets via Socket.io for triage queue and telehealth
- **Video**: WebRTC with Twilio/Daily.co for telehealth
- **AI/ML**: TensorFlow.js for no-show prediction, NLP for triage scoring
- **Notifications**: Firebase Cloud Messaging for medication reminders
- **Deployment**: Vercel (frontend) + Railway/AWS (backend)
- **Compliance**: HIPAA-compliant data encryption, audit logging

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/code-cure-hackathon.git
cd code-cure-hackathon/app

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the platform.

### Project Structure

```
app/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Landing page with role selection
│   │   ├── staff/                # Staff portal pages
│   │   │   ├── dashboard/        # Hospital operations overview
│   │   │   ├── scheduling/       # AI-powered scheduling
│   │   │   ├── medications/      # Patient compliance tracking
│   │   │   ├── triage/           # ER queue management
│   │   │   ├── telehealth/       # Virtual consultation console
│   │   │   └── reports/          # Clinical & financial reports
│   │   └── patient/              # Patient portal pages
│   │       ├── dashboard/        # Personal health overview
│   │       ├── appointments/     # Appointment management
│   │       ├── medications/      # Dose tracking & streaks
│   │       ├── telehealth/       # Video consultation
│   │       └── reports/          # Health summary
│   ├── components/ui/            # shadcn/ui component library
│   ├── context/                  # React Context (role management)
│   ├── data/                     # Mock data layer
│   │   ├── patients.ts           # 12 patients with Indian demographics
│   │   ├── doctors.ts            # 8 doctors across specialties
│   │   ├── appointments.ts       # 20 appointments (past & upcoming)
│   │   ├── medications.ts        # 15 medication records with adherence logs
│   │   ├── triage.ts             # 10 ER cases with AI assessments
│   │   └── reports.ts            # 5 report types with metrics
│   └── lib/                      # Utility functions
└── package.json
```

## Hospital Partnership Model

Code Cure is designed to work with **real healthcare partners**:

1. **Problem Discovery**: Partner hospitals present actual operational challenges
2. **Prototype Development**: Solutions are built using real data models and workflows
3. **Pilot Testing**: Winning prototypes are deployed in partner facilities
4. **Production Pipeline**: Successful pilots graduate to full production systems

### Partner Hospital Requirements
- Willingness to share anonymized operational data
- Dedicated liaison for requirements gathering
- Test environment for pilot deployment
- Feedback loop for iterative improvement

## Mock Data

The prototype uses realistic mock data representing an Indian healthcare context:
- **12 patients** with Indian names, insurance providers (Star Health, HDFC ERGO, Max Bupa), and realistic medical conditions
- **8 doctors** across Cardiology, Neurology, Orthopedics, Pediatrics, General Medicine, Dermatology, Psychiatry, and Emergency Medicine
- **20 appointments** with mixed statuses and types
- **15 medication records** with 7-day adherence logs
- **10 ER triage cases** with vitals and AI severity assessments
- **5 report types**: Compliance, Operational, Patient Summary, Financial, Quality

## Team

Built for the Code Cure Hackathon 2026.

## License

MIT
