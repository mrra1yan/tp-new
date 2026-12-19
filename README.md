# TradePact — Auth & Onboarding Design Studio

Standalone Vite + React Figma-style Canvas & Interactive Prototype Studio for TradePact's redesigned Auth and Onboarding flows.

## Run Locally

```bash
cd auth-onboarding-studio
npm install
npm run dev
```

Opens at **http://localhost:5174**.

## What's Inside

- **Two fresh design concepts** (same TradePact palette: orange `#ea580c`, cream `#f6f1e6`, charcoal `#1c1917`). Type is Bricolage Grotesque for display, Plus Jakarta Sans for UI and DM Mono for money.
  - **Concept A — Site Sheet** (light & minimal): cream canvas, one hairline header, flat controls with thin borders, and one small live preview card beside the form. Onboarding has a text step bar and a sticky Back / Continue footer.
  - **Concept B — Clean Slate** (white & focused): plain white canvas, a single focus card for auth, and onboarding that asks **one decision per screen** with big tiles, a thin progress line and a simple bottom bar.
- **14 screens × 2 concepts × Desktop & Mobile**:
  - `01 · Core Authentication`: Sign In, Sign Up (14-day trial), Two-Factor (Email/SMS)
  - `02 · Verification & Recovery`: Verify Email (OTP), Check Inbox + SMS fallback, Email Verified, Forgot Password, Reset Password (Form / Expired / Done)
  - `03 · Onboarding & First Quote`: Step 1 Business, Step 2 Tax & CIS, Step 3 Payments & Bank, Step 4 Terms & Conditions, First Quote demo, plus the Dashboard-ready hand-off
- **Figma-like Canvas Mode**: infinite drag-to-pan, `Ctrl + Scroll` zoom, Fit-to-Screen, labelled Sections, toggleable SVG flow arrows, Layers sidebar, UX Inspector and a **Compare** view.
- **Interactive Prototype Mode**: end-to-end click-through with shared live state, instant **A ↔ B** switching, Desktop/Mobile device frames, hotspot highlight (`H`) and Demo State controls.

## Code map

| What | Where |
|------|-------|
| Design tokens, buttons, inputs, keyframes | `src/index.css` |
| Shared UI primitives (`Field`, `Btn`, `Segmented`, `Tile`, `Display`, `Stamp`, …) | `src/components/ui/index.tsx` |
| Concept A shell, stage and screens | `src/concepts/conceptA/` |
| Concept B shell and screens | `src/concepts/conceptB/` |
| Studio chrome (toolbar, layers, canvas, inspector, player) | `src/studio/` |
| Screen metadata & UX notes | `src/data/screens.ts` |

Both concepts use `tone="paper"` (A) or `tone="night"` (B) on the shared primitives, and honour `prefers-reduced-motion`.
