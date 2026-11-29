# SmartCare

SmartCare is a hospital website and hospital-management-system project. The current milestone is the responsive frontend foundation, built with sample content and UI-only form flows.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Current frontend

- Public pages: home, about, doctors and doctor details, departments and department details, services, appointment request, contact, FAQ, privacy policy, and terms.
- Static doctor search by name, specialty, and department.
- Responsive dashboard shell and sample overview screens for Admin, Doctor, Patient, Receptionist, Pharmacist, and Laboratory roles.
- Login, registration, password recovery, and email verification screens are visual demos.
- Form submissions show local demo feedback; there is no live authentication, appointment API, email delivery, or persistence yet.

Do not enter real patient, health, financial, or account information. Doctor profiles, fees, contact details, metrics, and service content are sample project data.

## Technology

- Next.js 16 App Router, React, TypeScript
- Tailwind CSS 4 and project-native reusable UI primitives
- lucide-react icons
- Existing form, data-fetching, chart, and utility libraries are listed in `package.json`; add integrations only as their project phase begins.

## Project documentation

- [Documentation index](project-docs/README.md)
- [Development phases and checklists](project-docs/06-development-phases-and-checklists.md)
- [Feature requirements](project-docs/02-feature-requirements.md)
- [Technology and project structure](project-docs/05-ui-technology-and-structure.md)
- [Detailed original roadmap](SmartCare_Detailed_Requirements_and_Roadmap.md)

## Source layout

- `src/app/(public)` — public website routes
- `src/app/(auth)` — authentication UI routes
- `src/app/dashboard` — role dashboards
- `src/components` — shared layout, public, dashboard, auth, and UI components
- `src/data/public-content.ts` — sample public directory and page content

The detailed roadmap describes future backend, database, authorization, and operational workflows. Those features are not active in this frontend-only milestone.
