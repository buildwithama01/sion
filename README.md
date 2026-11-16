# SION

SION is an emergency response and citizen safety platform designed to help communities report incidents, receive safety alerts, and connect with emergency contacts while giving operations teams a dashboard for monitoring and response coordination.

The project is structured as a monorepo with two primary applications:

- Mobile app: built with Expo + React Native for citizens and field users
- Web admin dashboard: built with Next.js for command center staff and administrators

The goal is to bridge public-facing safety reporting with staff-side oversight, so incident reports, emergency alerts, alert broadcasts, and emergency contact workflows can be managed from a single system.

## What this project is about

SION is meant to support real-world emergency response operations in a simplified but realistic way. The product centers on four major pillars:

1. Reporting incidents from the field
   - Users can log a report with details, location, category, and supporting evidence
   - Reports can move through statuses such as submitted, under investigation, and resolved
   - Administrators can update investigation notes and response progress

2. Emergency broadcast and safety alerts
   - Operations teams can publish alerts to citizens
   - Alerts include severity, category, affected area, instructions, and timeline updates
   - The mobile experience is designed to surface public safety information quickly and clearly

3. Emergency SOS and wearable safety integration
   - The system is designed around SafeBand-style wearable devices and distress events
   - SOS triggers can be monitored, assigned, and managed by response teams
   - Device telemetry and emergency contact activity are represented in the data models

4. Citizen and staff coordination
   - Citizens can manage emergency contacts and track personal safety details
   - Staff and command center users can monitor operations, assigned incidents, and user/device records
   - The web dashboard acts as the operational control layer

## Product vision

SION aims to create a safer community response layer where:

- citizens can report what is happening quickly
- emergency teams can triage incidents in real time
- alerts reach the right audience with clear instructions
- responders have visibility into SOS activity and field conditions
- staff can manage operations from a dashboard without needing fragmented tools

This is not just an event app; it is an operational safety ecosystem for reporting, alerts, response, and monitoring.

## Current project scope

The repository currently contains the UI and product flows for the platform, with a focus on the first launch workflows:

- reports management
- alert dispatch and alert lifecycle updates
- emergency contacts management
- SOS / emergency events
- notification and dashboard overview
- staff, users, safebands, and admin management screens

The project is currently structured as a high-fidelity prototype and frontend experience, with mock data used to represent live records. The codebase is prepared for a future Supabase-backed backend, with strong emphasis on data access control and operational workflows.

## Monorepo structure

```text
sion/
├── apps/
│   ├── mobile/              # Expo + React Native app
│   └── web/                 # Next.js admin dashboard
├── package.json            # workspace root scripts
├── AGENTS.md               # repo-specific operational guidance
├── LICENSE
├── README.md
└── ...
```

## Apps overview

### 1) Mobile app (`apps/mobile`)

The mobile app is designed for public and field-facing users.

Main responsibilities:

- onboarding and permission flow
- report submission and evidence capture
- emergency contacts management
- alert viewing and live updates
- SOS / SafeBand monitoring views
- notifications and personal safety features

Technology stack:

- Expo
- React Native
- Expo Router
- TypeScript
- shared UI components and reusable screen patterns

### 2) Web admin app (`apps/web`)

The web app is the operational control center for staff and administrators.

Main responsibilities:

- dashboard overview and KPI cards
- reports management and investigation workflows
- alerts creation and broadcast monitoring
- emergency / SOS event viewing
- notifications and dispatch controls
- staff, users, and device administration
- settings, profile, and access management screens

Technology stack:

- Next.js
- React
- TypeScript
- Tailwind CSS
- shared component library for dashboard views and tables

## Key features represented in the UI

### Reporting feature set

- incident report intake
- category selection and evidence attachment preview
- report tracking and status processing
- investigation updates and timeline logs
- report detail panel with operational metadata

### Alert feature set

- create safety alerts
- categorize alerts by severity and type
- show broadcast reach and public safety instructions
- transition alert states such as active, contained, retracted, and resolved
- append live response updates after publishing

### Emergency contact feature set

- contact record management
- relationship tagging
- verification workflow concept
- emergency contact list in mobile and admin contexts

### SOS and wearable monitoring

- distress trigger events
- user and device association
- device status and battery telemetry
- dispatch coordination screens
- GPS and trigger details

### Admin dashboard

- overview cards and charts
- recent incidents, reports, and SOS events
- data tables with filters and pagination
- detail slide-over panels
- staff, user, and device information management views

## Design direction

The UI is intentionally built around a modern emergency-response design system:

- dark-violet brand palette for authority and urgency
- clean white surfaces and soft neutral backgrounds
- bold typography and structured metadata blocks
- card-based modules for operational clarity
- side navigation and dashboard shells to support command-center flows
- mobile-first patterns in the app and desktop-first operations in the web dashboard

## Data model direction and backend plan

Although the current project is front-end heavy, the intended backend architecture is based around Supabase, using:

- Supabase Auth for user authentication and role-based access
- Postgres database for operational records
- Row-level security for access enforcement
- Storage for evidence, media, and attachments
- realtime and notification support for live updates

Planned core tables include concepts around:

- users / profiles
- reports
- report evidence
- alerts
- alert updates
- emergency contacts
- sOS events
- safeband devices
- staff accounts
- notification logs
- audit trail

This is important because the current UI uses mock data in several places, and the next major phase should convert those to real database-backed records with policies and secure workflows.

## Security and governance mindset

The project is designed with awareness that public safety systems must be held to a high security standard.

Key principles for future implementation:

- no privileged logic should run in the client
- admin actions must be permission-scoped and verified
- data access must be restricted via RLS and role checks
- verification workflows should not be simulated without actual backend enforcement
- audit logs should be maintained for every operational change

## Running the project

From the repository root:

```bash
npm install
```

Start both apps together:

```bash
npm run dev
```

Start the mobile app only:

```bash
npm run mobile
```

Start the web dashboard only:

```bash
npm run web
```

Run lint checks:

```bash
npm run lint
```

Run TypeScript checks:

```bash
npm run typecheck
```

## Workspace commands

### Mobile app

Inside `apps/mobile`:

```bash
npm run start
npm run android
npm run ios
npm run web
npm run lint
npm run typecheck
```

### Web dashboard

Inside `apps/web`:

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
```

## Current development status

This repository is currently in a product-prototype and design-validation phase. The screens and flows are built to demonstrate the user experience, operations logic, and information architecture of a real emergency coordination product.

The next major step after UI completion is to move from static mock data to live data integration with Supabase, including:

- authentication and authorization
- real report creation and lifecycle updates
- actual alert publishing and response logs
- emergency contact verification and access control
- SOS and SafeBand event data persistence
- notification delivery and read status tracking

## Why this project matters

SION is built to serve communities that need faster incident reporting, clearer public communication, and better operational visibility during emergencies. The platform is designed to reduce friction between people reporting incidents and the teams responding to them.

By combining a mobile citizen experience with an operations dashboard, the system gives both sides of the emergency response chain a shared operating picture.

## Summary

SION is a civic safety and emergency response platform with a strong mobile + admin dashboard structure. The current codebase focuses on UI flows, operational screens, and user experience patterns for:

- public reporting
- alert broadcasts
- SOS and device-based incidents
- emergency contact management
- response coordination in a command-center dashboard

The product is positioned as a modern emergency coordination platform with a realistic path toward live backend integration using Supabase and secure operational workflows.
