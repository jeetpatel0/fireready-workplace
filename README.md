# FireReady Workplace

FireReady is a responsive React, TypeScript and Vite website for workplace fire-safety awareness in Canadian construction, mining, forestry and utility settings. It is an educational resource, not a substitute for employer-specific instruction, qualified practice or legal advice.

## Run locally

```bash
npm ci
npm run dev
```

Build with `npm run build` and inspect the production output with `npm run preview`.

## Content and routes

- `src/data/content.ts` holds shared program-introduction, learning-cycle, design-principle and evaluation labels.
- `src/pages/AssignmentPages.tsx` renders the consolidated assignment sections and keeps missing source information identified rather than filling gaps.
- `src/main.tsx` contains the existing content for all five sectors, their training modules and quizzes, local progress, evaluation interaction, resources and About page.
- `public/` contains the supplied project references, mining video and image assets; image attributions are listed in `public/images/SOURCES.md`.

The nine assignment sections are available at `/`, `/introduction`, `/needs-analysis`, `/audiences`, `/methods`, `/learning-design`, `/learn`, `/evaluation` and `/challenges`. `Resources` and `About Us` are supplementary pages. The Training Module hub links to the existing five industry courses; legacy industry routes remain available.

## Deployment

The site builds to `dist/`. The GitHub Pages workflow prepares direct entry points for client-side routes and deploys on a push to the configured branch or a manual workflow run. Build and preview locally before publishing.
