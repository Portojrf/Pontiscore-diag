# PontiScore — Product Requirements Document (PRD)

## Overview
PontiScore is a premium mobile app (Expo/React Native) that diagnoses the digital presence of small businesses through a 10-question quiz and captures qualified leads. Language: **Portuguese (Portugal)**.

## User Flow
1. **Landing** — Value prop hero + "Comecar Diagnostico" CTA.
2. **Question** — 10 questions, progress bar, 4 answer options (Sim / Em grande parte / Parcialmente / Nao), auto-advance.
3. **Dashboard** — Score gauge, tier, 5 pillar scores, strengths, weaknesses, recommendations + lead-capture form.
4. **ThankYou** — Success screen after lead submission.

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
