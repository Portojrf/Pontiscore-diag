# PontiScore — Product Requirements Document (PRD)

## Overview
PontiScore is a premium **responsive web app** (React 19 + Vite + TypeScript, backend FastAPI + MongoDB) that diagnoses the digital presence of small businesses through a 10-question quiz and captures qualified leads. Language: **Portuguese (Portugal)**. Target deployment: embedded / hosted on a self-hosted WordPress site (PTServidor).

## Architecture
- **Frontend**: React 19 + Vite 6 + TypeScript, React Router v7, lucide-react icons. Pure HTML/CSS/JS bundle — no React Native / Expo. Dev server on port 3000 via a `yarn expo` shim script that spawns `vite --host 0.0.0.0 --port 3000` (keeps the read-only supervisor config compatible).
- **Backend**: FastAPI + MongoDB (Motor). All routes under `/api/*`. Kubernetes ingress forwards `/api/*` to :8001 in preview; Vite dev server proxies `/api` to `http://localhost:8001` as well.
- **Legacy Expo project preserved** in `/app/frontend-expo-backup/` for reference.

## User Flow
1. **Landing** (`/`) — Value prop hero + "Começar Diagnóstico" CTA. Split-column layout on desktop, stacked with sticky CTA on tablet/mobile.
2. **Diagnóstico** (`/diagnostico`) — 10 questions, progress bar, 4 answer options (Sim / Em grande parte / Parcialmente / Não), auto-advance.
3. **Resultado** (`/resultado/:id`) — Score gauge (270° SVG), tier, 5 pillar scores with animated bars, strengths, weaknesses, recommendations + lead-capture form on dark card.
4. **Obrigado** (`/obrigado`) — Success screen after lead submission.

## Scoring
- 4-option scale: Sim=10 / Em grande parte=7 / Parcialmente=4 / Nao=0
- 10 questions -> 0–100 PontiScore
- 5 Pillars: Frequencia & Consistencia (Q1,Q2), Alcance & Performance (Q3,Q10), Estrategia & Investimento (Q5,Q6), Identidade Visual (Q7), Planeamento & Conversao (Q4,Q8,Q9)
- Each pillar normalized 0-100

## Backend (FastAPI + MongoDB)
- `GET /api/questions` — list of questions + pillar map
- `POST /api/diagnostic` — compute + persist score
- `GET /api/diagnostic/{id}` — fetch persisted diagnostic (dashboard uses this)
- `POST /api/lead` — persist lead, build PDF, send emails via Resend (to lead + admin), returns email_sent flag
- `GET /api/leads` — list all leads (admin)

## Integrations
- **Resend** — email delivery with PDF attachment. Requires `RESEND_API_KEY`. If missing, lead saves succeed but `email_sent=false`.
- **reportlab** — PDF report generation with pillar table, strengths/weaknesses, recommendations.

## Design
- Personality: "iOS-Native Clean"; Sage/moss green palette (`#3A5A40`), premium B2B tone.
- Icons: Ionicons; charts: react-native-svg for the circular gauge.
- Animations: react-native-reanimated (FadeIn/ZoomIn), Haptics on selection/success.

## Business Enhancement
The lead form is embedded directly after the diagnostic result on the dashboard (not gated), maximizing conversion. Optional phone field reduces friction. Dark inverted card creates visual break and premium contrast.
