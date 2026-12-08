<div align="center">

# `// DHAIRYA VERMA`

**Creative Web Developer · React, TypeScript & AI Systems**

[![Live Portfolio](https://img.shields.io/badge/LIVE_DEMO-portfolio--phi--inky--23.vercel.app-0B0F17?style=for-the-badge&logo=vercel&logoColor=22D3EE)](https://portfolio-phi-inky-23.vercel.app/)
[![GitHub](https://img.shields.io/badge/GITHUB-Dhairya--code-0B0F17?style=for-the-badge&logo=github&logoColor=818CF8)](https://github.com/Dhairya-code)
[![Tests](https://img.shields.io/badge/VITEST-13%2F13_PASSING-10B981?style=for-the-badge&logo=vitest&logoColor=white)](#verification)

*Scroll-active background portrait · Dark spatial glassmorphism · Live GitHub REST API sync*

</div>

---

## Architecture Overview

```text
┌───────────────────────────────────────────────────────────────────────────┐
│  FIXED SPATIAL MESH + SCROLL-ACTIVE BACKGROUND PORTRAIT (Framer Motion)   │
│  scrollYProgress (0 → 1) ──▶ useSpring ──▶ portrait x: 18vw → -24vw       │
└───────────────────────────────────────────────────────────────────────────┘
                                     ▲
                                     │ layered behind (z-0 / z-10)
┌───────────────────────────────────────────────────────────────────────────┐
│  FOREGROUND GLASS INTERFACE (React 19 + TypeScript + Tailwind CSS)        │
│  ├── Header.tsx          Top scroll-progress bar, Light/Dark toggle       │
│  ├── HeroAboutStage.tsx  Syne + JetBrains Mono hero & bio highlights      │
│  ├── Projects.tsx        Live GitHub API sync + search/filter + fallback  │
│  ├── Skills / Edu / Exp  Modular spatial glass cards                      │
│  └── Contact.tsx         Client-side validation + async API submission    │
└───────────────────────────────────────────────────────────────────────────┘
```

---

## Core Highlights

| Layer | Implementation | Details |
| :--- | :--- | :--- |
| **Scroll Motion** | `framer-motion` (`useScroll`, `useSpring`, `useTransform`) | Background mesh stays stationary while the feathered portrait glides smoothly left on scroll (`prefers-reduced-motion` safe). |
| **Live GitHub API** | `axios` (`src/services/githubApi.ts`) | Fetches profile metrics (`public_repos`, `followers`, `avatar_url`) and non-fork repos, merging live stars/forks with curated case studies. |
| **Contact API** | `fetch` + validation (`src/services/contactApi.ts`) | Per-field bounds & format checks (`name`, `email`, `subject`, `message`), inline errors, and accessible `role="status"` / `role="alert"` banners. |
| **Design System** | `Syne` · `Plus Jakarta Sans` · `JetBrains Mono` | `#050508` void canvas, `backdrop-blur-xl` panels, `44×44px` touch targets, and pointer-gated hover transitions. |

---

## Project Structure

```text
Portfolio/
├── index.html
├── package.json
├── vitest.config.ts
├── tailwind.config.js
├── public/
│   ├── profile.jpg                 # Optional local portrait (auto-falls back to GitHub avatar)
│   └── vite.svg
└── src/
    ├── App.tsx
    ├── index.css
    ├── services/
    │   ├── githubApi.ts            # GitHub REST API client, input checks, merge & filter logic
    │   └── contactApi.ts           # Contact form validation & submission
    ├── components/
    │   ├── layout/
    │   │   ├── Header.tsx
    │   │   └── Footer.tsx
    │   └── sections/
    │       ├── HeroAboutStage.tsx
    │       ├── Projects.tsx
    │       ├── Skills.tsx
    │       ├── Education.tsx
    │       ├── Experience.tsx
    │       └── Contact.tsx
    └── __tests__/
        ├── githubApi.test.ts
        ├── contactApi.test.ts
        └── portfolio.test.tsx
```

---

## Verification & Local Setup

```powershell
npm install
npm run dev       # Start Vite dev server (http://localhost:5173)
npm test          # Run Vitest unit & component suite (13/13 passing)
npm run lint      # Run ESLint (0 errors)
npm run build     # Type-check (tsc -b) and build dist/
```

---

<div align="center">

Built by **Dhairya Verma** · [LinkedIn](https://www.linkedin.com/in/dhairya-verma-7664993ba/) · [Email](mailto:vdhairyaofficial@gmail.com)

</div>
