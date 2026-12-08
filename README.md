# Dhairya Verma — Responsive Portfolio Website (React + API Integration)

A redesigned, responsive developer portfolio built with **React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, and Axios**, featuring a scroll-scrubbed portrait stage, live GitHub REST API synchronization, validated contact submission, and automated Vitest tests.

## Key Features

- **Scroll-Driven Portrait Stage (`src/components/sections/HeroAboutStage.tsx`)**:
  - Uses `framer-motion` (`useScroll`, `useTransform`, `useSpring`, `useReducedMotion`) to scrub the portrait frame across the **Hero → About** scroll corridor (`scale`, `y`, `rotate`, inner image parallax, and live scroll progress indicator).
  - Supports drop-in local portrait replacement at `public/profile.jpg`, falling back automatically to the live GitHub avatar (`https://github.com/Dhairya-code.png`) and an inline SVG fallback if offline.
  - Respects `prefers-reduced-motion` and adapts to stacked scroll motion on mobile viewports (`< 1024px`).
- **Live GitHub API Integration (`src/services/githubApi.ts`)**:
  - Fetches profile stats (`public_repos`, `followers`, `avatar_url`) and non-fork repositories via `axios` from `https://api.github.com/users/Dhairya-code`.
  - Merges live repository metrics (stars, forks, primary language) with curated project highlights (`ZenithFeed`, `Online Banking System`, and TEN Internship Day 1–3 projects).
  - Includes loading skeletons, search & language/featured tabs, URL protocol validation (`isSafeHttpUrl`), and graceful fallback recovery on network or rate-limit errors.
- **Validated Contact Form API (`src/services/contactApi.ts`)**:
  - Performs client-side input validation (`name`, `email`, `subject`, `message` bounds and formatting) with inline field errors and accessible `role="status"` / `role="alert"` banners.
- **Responsive & Touch-Aware Design (`src/index.css`)**:
  - Dual Light/Dark mode toggle with `localStorage` persistence, `44×44px` `.touch-target` controls, pointer-gated card hover transitions (`@media (hover: hover) and (pointer: fine)`), and top scroll-progress indicator.

## Project Structure

```text
Portfolio/
├── index.html
├── package.json
├── vitest.config.ts
├── tailwind.config.js
├── public/
│   ├── profile.jpg          # (Optional) Drop your personal portrait photo here
│   └── vite.svg
└── src/
    ├── App.tsx
    ├── index.css
    ├── services/
    │   ├── githubApi.ts     # GitHub REST API client, input checks, merge & filter logic
    │   └── contactApi.ts    # Contact form validation & submission
    ├── components/
    │   ├── layout/
    │   │   ├── Header.tsx   # Scroll progress bar, nav links, theme & mobile drawer toggle
    │   │   └── Footer.tsx
    │   └── sections/
    │       ├── HeroAboutStage.tsx
    │       ├── Skills.tsx
    │       ├── Projects.tsx
    │       ├── Education.tsx
    │       ├── Experience.tsx
    │       └── Contact.tsx
    └── __tests__/
        ├── githubApi.test.ts
        ├── contactApi.test.ts
        └── portfolio.test.tsx
```

## Scripts

```powershell
npm install
npm run dev       # Start local Vite dev server
npm run test      # Run Vitest unit & component suite (vitest run)
npm run lint      # Run ESLint across TypeScript/React files
npm run build     # Type-check (tsc -b) and build production bundle (dist/)
npm run preview   # Preview production bundle locally
```

## Replacing Your Portrait Photo

To use a custom portrait photo instead of your GitHub avatar, place your image at:

`public/profile.jpg`

No code edits are required — the app automatically prioritizes `/profile.jpg`.
