# Lab 6 task decomposition

Status: **T01-T07 complete.** All paths below are relative to `Excercise_0/`, except the repository-level `.gitignore`. The repository started empty, so legacy fixes were enforced in the new implementation.

| ID | Status | Commit | Task and exact files | Depends on | Verifiable acceptance criteria |
| --- | --- | --- | --- | --- | --- |
| T01 | Done | `56fb25d` | Bootstrap React 19, Vite, strict TypeScript, dependencies, example environment: `package.json`, `package-lock.json`, `index.html`, `tsconfig.json`, `tsconfig.app.json`, `vite.config.ts`, `.env.example`, `src/vite-env.d.ts`, `src/main.tsx`, `src/App.tsx`; repository `.gitignore` | Phase 1 | `createRoot` renders `App` inside `StrictMode`; strict typecheck and build pass; no hardcoded credentials. |
| T02 | Done | `6129673` | Define runtime contracts: `src/types/post.ts`, `src/types/story.ts`, `src/types/auth.ts` | T01 | Zod v4 `safeParse` schemas cover posts, stories, credentials, and registration; inferred types contain no `any`. |
| T03 | Done | `84f1b8a` | Implement Firebase and auth boundary: `src/lib/firebase.ts`, `src/hooks/useAuth.ts` | T02 | Modular Firebase imports; all config comes from `VITE_*`; auth listener subscribes once and unsubscribes; invalid external user data cannot enter app state. |
| T04 | Done | `39d1282` | Implement realtime delta hook: `src/hooks/useSocialFeed.ts`, `src/hooks/usePusherDelta.ts` | T02 | `inserted` payload uses `PostSchema.safeParse`; duplicate `_id` is ignored; channel, subscription, and connection are fully cleaned up; no full-feed refetch. |
| T05 | Done | `1675620` | Build accessible feed UI: `src/components/StoriesStrip.tsx`, `src/components/PostStream.tsx`, `src/App.tsx`, `src/styles.css` | T02, T04 | Stories are named; posts use stable keys; Like, Verify, Share are keyboard operable buttons with dynamic labels and pressed states; focus is visible; text and controls meet WCAG 2.2 AA contrast, target size, and semantics. |
| T06 | Done | `8c9a381` | Build accessible evidence form and dialog: `src/components/EvidenceUploadForm.tsx`, `src/components/EvidenceDialog.tsx`, `src/App.tsx`, `src/styles.css` | T05 | Native form submission and browser `FormData`; each input has a `useId` linked label; dialog has an accessible name, closes by keyboard, and returns focus; status is announced; no manual multipart headers. |
| T07 | Done | `42590d3` | Add auth dialog and validated submission: `src/components/AuthDialog.tsx`, `src/App.tsx`, `src/styles.css` | T03, T06 | Login and registration validate with Zod before Firebase calls; native forms, linked labels, keyboard accessible dialog, visible focus, and announced errors satisfy WCAG 2.2 AA. |

## Verification matrix

| Task | React 19 createRoot | TS strict + Zod v4 | Firebase modular | Native FormData | Pusher delta + teardown | WCAG 2.2 AA |
| --- | --- | --- | --- | --- | --- | --- |
| T01 | Verify root | Verify compiler/dependency | Verify dependency | N/A | Verify dependency | Verify document language |
| T02 | N/A | Verify schemas | N/A | N/A | Verify Post contract | N/A |
| T03 | N/A | Validate external auth state | Verify imports/listener | N/A | N/A | N/A |
| T04 | N/A | Validate realtime payload | N/A | N/A | Verify dedupe/cleanup | N/A |
| T05 | Verify mounted UI | Typed props | N/A | N/A | Consume hook | Verify buttons, names, focus, contrast |
| T06 | N/A | Validate submission | N/A | Verify native API | N/A | Verify form, labels, dialog, status |
| T07 | N/A | Validate credentials | Verify auth calls | N/A | N/A | Verify form, labels, dialog, errors |

`src/hooks/useSocialFeed.ts` follows the Sprint 1 code contract. `src/hooks/usePusherDelta.ts` exports a wrapper around that hook so both named specifications are met without duplicate subscriptions.

## Completed verification

- `npx tsc --noEmit`: passed with zero errors.
- `npm run build`: passed after moving the project into `Excercise_0/`.
- Source inspection: no hardcoded credentials, `console.log` in JSX, or missing post/story keys found.
- WCAG 2.2 AA: semantic controls, labels, dialog names, and visible focus were implemented. Automated or manual accessibility auditing has not been completed, so full conformance is not yet verified.
- Runtime integrations need values from `.env.example`; the local shell runs without them. Public deployment is disabled; use the local Vite server to test.
