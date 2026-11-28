# HireFlow

HireFlow is a frontend-only Applicant Tracking System for managing jobs, candidates, interviews, and recruiting analytics.

## Demo logins

Open `/login` and choose one simulated role:

| Role        | Email                       | Permissions                                               |
| ----------- | --------------------------- | --------------------------------------------------------- |
| Admin       | `admin@hireflow.demo`       | Full demo access, including settings and data reset       |
| Recruiter   | `recruiter@hireflow.demo`   | Jobs, candidates, bulk actions, scorecards, and analytics |
| Interviewer | `interviewer@hireflow.demo` | Candidate review and scorecard submission                 |

Authentication is session-only and is not real security.

## Run locally

```bash
npm install
npm run dev
```

## Check

```bash
npm run build
npm run lint
npm run test
```

## Tech decisions

- React 18/19, Vite, and JavaScript
- Tailwind CSS v4 design tokens and IBM Plex Sans
- React Router with lazy-loaded pages
- Context API with `useReducer` for normalized feature state
- React Hook Form and Zod for validated forms
- Recharts for analytics
- `@dnd-kit` for mouse, touch, and keyboard Kanban movement
- Versioned `localStorage` persistence; `sessionStorage` for simulated authentication
- Vitest and React Testing Library

## Mock data

Seed records come from `src/data/*.json`. Run `node scripts/generate-mock-data.js` to regenerate jobs, candidates, users, and interviews. The mock API adds delays and occasional failures to exercise loading and retry states.

## Screenshots

Add captures of the dashboard, pipeline, candidate comparison, calendar, and analytics views under `public/screenshots/`, for example:

- `public/screenshots/dashboard.png`
- `public/screenshots/pipeline.png`
- `public/screenshots/calendar.png`
- `public/screenshots/analytics.png`

## Responsive verification

Layouts are designed and checked at 360, 390, 768, 1024, and 1440px:

- Mobile uses card views and the navigation drawer.
- Tablet uses the icon/compact sidebar and responsive grids.
- Desktop uses the full sidebar and wide table/chart layouts.
- Controls maintain at least 44px touch targets.

## Deployment

Deploy the project to Vercel with `npm run build`. `vercel.json` rewrites every route to `index.html` for React Router.
