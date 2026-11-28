# AGENTS.md: HireFlow

## 1. Project Purpose

HireFlow is a frontend-only Applicant Tracking System (ATS). It gives hiring teams one workspace to manage job openings, move candidates through a pipeline, schedule interviews, and review hiring analytics.

**Problem it solves:** Small and mid-size companies track candidates in spreadsheets and email. Nobody knows who is stuck in which stage and feedback gets lost.

## 2. Uses (What the App Is Used For)

- Recruiters: create jobs, review candidates, move them across stages, bulk-reject or tag.
- Hiring managers: compare candidates side by side, track pipeline health.
- Interviewers: view assigned interviews, submit scorecards (limited permissions).
- Admin: manage jobs, users, settings, reset demo data.

## 3. Scope Rules (Frontend Only)

- NO backend, NO REST API, NO database, NO paid API keys.
- All data comes from `src/data/*.json` through `src/services/mockApi.js`.
- Persistence: `localStorage` (app data), `sessionStorage` (auth session).
- Authentication and roles are simulated on the frontend. Never claim this is real security.

## 4. Tech Stack

React 18/19, JavaScript (ES6+, no TypeScript), Vite, Tailwind CSS v4, React Router DOM, Context API + `useReducer`, React Hook Form + Zod, Recharts, Lucide React, `@dnd-kit`, `date-fns`, `sonner`, Vitest + React Testing Library.

## 5. Commands

```bash
npm install
npm run dev        # start dev server
npm run build      # production build
npm run preview    # preview production build
npm run test       # run Vitest
npm run lint       # ESLint
npm run format     # Prettier
node scripts/generate-mock-data.js   # regenerate seed JSON
```

## 6. Folder Structure

```
hireflow/
├── public/
│   └── favicon.svg
├── scripts/
│   └── generate-mock-data.js
├── src/
│   ├── app/
│   │   ├── App.jsx
│   │   ├── router.jsx            # lazy-loaded routes
│   │   └── providers.jsx
│   ├── components/
│   │   ├── ui/                   # Button, Input, Select, Badge, Modal, Drawer, Tabs, Skeleton
│   │   ├── layout/               # AppShell, Sidebar, Topbar, MobileNav, PageHeader
│   │   ├── data/                 # DataTable, FilterBar, Pagination, EmptyState, ErrorState
│   │   ├── charts/               # ChartCard, FunnelChart, TrendChart, SourceChart
│   │   └── guards/               # ProtectedRoute, RoleGate, ErrorBoundary
│   ├── features/
│   │   ├── auth/                 # AuthContext, LoginForm, useAuth, roles.js
│   │   ├── jobs/                 # jobsReducer, JobForm steps, JobCard, JobsTable
│   │   ├── candidates/           # candidatesReducer, CandidateDrawer, ScorecardForm, CompareView
│   │   ├── pipeline/             # KanbanBoard, KanbanColumn, CandidateCard, pipelineReducer, stages.js
│   │   ├── calendar/             # CalendarGrid, EventModal, conflict utils
│   │   └── analytics/            # selectors, chart configs
│   ├── hooks/                    # useLocalStorage, useDebounce, useMediaQuery, usePagination, useUrlFilters
│   ├── pages/
│   │   ├── LoginPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── JobsPage.jsx
│   │   ├── NewJobPage.jsx
│   │   ├── JobDetailPage.jsx
│   │   ├── CandidatesPage.jsx
│   │   ├── CandidateDetailPage.jsx
│   │   ├── CalendarPage.jsx
│   │   ├── AnalyticsPage.jsx
│   │   ├── SettingsPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── services/
│   │   ├── mockApi.js            # async fns, artificial delay + failure rate
│   │   └── storage.js            # versioned localStorage wrapper
│   ├── data/                     # jobs.json, candidates.json, users.json, interviews.json
│   ├── utils/                    # cn.js, formatters.js, csv.js, validators.js
│   ├── styles/index.css          # @import "tailwindcss"; @theme tokens
│   └── main.jsx
├── tests/
├── vite.config.js
├── eslint.config.js
├── .prettierrc
└── README.md
```

## 7. Routes

`/login`, `/dashboard`, `/jobs`, `/jobs/new`, `/jobs/:jobId`, `/candidates`, `/candidates/:id`, `/calendar`, `/analytics`, `/settings`, `*` (404)

## 8. Architecture Rules

- Feature-first: each feature owns its components, reducer, and selectors. Shared UI lives in `components/`.
- Components never import JSON directly. They call `services/mockApi.js`.
- Reducers are pure, exported, and unit tested.
- Normalize state: candidates by ID, stage membership as ID arrays.
- Search, filters, sort, and page live in URL query params.
- Lazy-load every page with `React.lazy` + `Suspense`.
- Wrap risky areas in `ErrorBoundary`.

## 9. Coding Conventions

- Function components and hooks only. One component per file, PascalCase filename.
- Hooks start with `use`. Utilities are camelCase.
- Use `cn()` (clsx + tailwind-merge) for conditional classes.
- Use `useMemo`/`useCallback`/`React.memo` only where measured or clearly needed.
- Stable `key` props (IDs, never array index for dynamic lists).
- No inline magic strings for stages or roles: import from `stages.js` and `roles.js`.
- Icons: Lucide React only.

## 10. Design System

- Style: calm, dense work tool. No gradient backgrounds, no glassmorphism.
- Fonts: IBM Plex Sans via `@fontsource`. Use `tabular-nums` in tables and stats.
- Colors (light / dark): background `#FAFAF9` / `#0F1412`, surface `#FFFFFF` / `#171D1A`, border `#E7E5E4` / `#2A332F`, text `#1C1917` / `#ECEFED`, primary `#0F766E` / `#2DD4BF`, success `#15803D`, warning `#B45309`, danger `#B91C1C`.
- Transitions 150–200ms; respect `prefers-reduced-motion`.
- Every data view needs loading (skeleton), empty, and error (retry) states.

## 11. Accessibility Requirements

- Visible focus rings, keyboard-operable drag and drop, focus trap in modals, focus returns on close.
- Labels and error messages linked to inputs (`aria-describedby`).
- `aria-live` for toasts. Contrast 4.5:1 minimum. Touch targets 44px minimum.

## 12. Responsive Rules

Test at 360, 390, 768, 1024, 1440px. Sidebar (desktop) → icon rail (tablet) → bottom nav/drawer (mobile). Tables become cards below 640px. Drawers become full-screen sheets on mobile. No horizontal page scroll.

## 13. Roles and Permissions

| Action                                                         | Admin | Recruiter | Interviewer |
| -------------------------------------------------------------- | ----- | --------- | ----------- |
| Delete job                                                     | Yes   | No        | No          |
| Create/edit job                                                | Yes   | Yes       | No          |
| Move candidates                                                | Yes   | Yes       | No          |
| Submit scorecard                                               | Yes   | Yes       | Yes         |
| View analytics                                                 | Yes   | Yes       | No          |
| Enforce in both UI (`RoleGate`) and routes (`ProtectedRoute`). |

## 14. Definition of Done (per feature)

- [ ] Works on mobile, tablet, desktop
- [ ] Loading, empty, error states present
- [ ] Keyboard accessible
- [ ] Reducer/util tests written
- [ ] No console errors or lint warnings
- [ ] Persists correctly after refresh

## 15. Do / Don't

**Do:** keep components small, reuse `DataTable` and `ui/` primitives, handle corrupted localStorage by falling back to seed data.
**Don't:** add a backend, add paid services, use `localStorage` for the auth session, put business logic inside JSX, or build one-off table markup.

## 16. Agent Workflow

1. Read this file before making changes.
2. Plan the change in a few lines, then implement.
3. Reuse existing components before creating new ones.
4. Run `npm run lint` and `npm run test` before finishing.
5. Summarize what changed and which files were touched.
