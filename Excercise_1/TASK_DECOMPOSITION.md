# Exercise 1.1, 1.2 and Sprint 2 task decomposition

All targets are under `Excercise_1/`. Execute tasks in order; update status and commit each task separately. Each UI task requires keyboard access, linked labels, announced errors and progress, visible focus, and WCAG 2.2 AA contrast.

| ID | Status | Target files | Depends on | Acceptance |
| --- | --- | --- | --- | --- |
| T01 | Done | `package.json`, `package-lock.json`, `tsconfig.json`, `.env.example` | Phase 1 | Express 5, Mongoose 8, AWS SDK, Firebase Admin and Zod installed; strict TypeScript passes; no legacy GridFS or browser Node form-data. |
| T02 | Done | `server/config.ts`, `server/models/Post.ts` | T01 | Server-only storage configuration; Mongoose schema has required metadata fields, timestamps and descending createdAt index; no binary storage. |
| T03 | Done | `server/middleware/auth.ts`, `server/middleware/errorHandler.ts` | T01 | Missing/invalid Firebase Bearer token returns 401; async failures reach Express 5 error handler. |
| T04 | Done | `server/routes/media.ts`, `server/app.ts`, `server/index.ts` | T02,T03 | Authenticated Zod-valid sign request; invalid MIME or size over 5MB returns 400; ContentType-bound R2/S3 PUT URL expires in 120 seconds; only upload and public URLs returned. |
| T05 | Done | `server/routes/posts.ts`, `server/app.ts` | T02,T03 | GET returns 20 latest metadata records; authenticated POST validates caption, username and CDN URL; no binary enters MongoDB. |
| T06 | Done | `src/components/MediaUpload.tsx`, `src/lib/firebase.ts`, `src/App.tsx`, `src/styles.css` | T04,T05 | Three steps: sign, direct PUT, metadata POST. File input uses `useId` label, keyboard access, disabled upload state, progressbar/live status, clear errors and visible focus meeting WCAG 2.2 AA. |
| T07 | Not applicable | `server/middleware/uploadGuard.ts` | T01 | If avatar proxy is used, multer 2.3+ caps size at 5MB and validates JPEG/PNG/WebP magic bytes. Otherwise document as not applicable. |

## Verification checklist

| Task | Legacy removal | Direct upload | Express/Mongoose | Security | WCAG 2.2 AA |
| --- | --- | --- | --- | --- | --- |
| T01 | Dependency scan | Dependencies | Strict build | Environment placeholders | N/A |
| T02 | No GridFS | CDN metadata only | Schema/index | Server secrets only | N/A |
| T03 | No callbacks | N/A | Async middleware | 401 token check | N/A |
| T04 | No GridFS | Sign + PUT URL | Async route | MIME, size, ContentType, expiry | N/A |
| T05 | No binaries | Metadata persistence | Async route/lean query | Auth + Zod | N/A |
| T06 | No Node form-data | Sign, PUT, POST | N/A | No storage secrets in bundle | Label, progress, status, focus |
| T07 | No legacy multer | N/A | N/A | 2.3+, limit, magic bytes | N/A |

Before each commit: run `npx tsc --noEmit`, build, inspect banned patterns and secrets, run applicable HTTP checks, then stage only that task's files. Prior Sprint 1 work remains in `Excercise_0/`.







## Sprint 2 verification notes

- Avatar proxy is not used, so multer and uploadGuard.ts are intentionally absent (T07).
- TypeScript and Vite build pass. Live R2, Firebase and MongoDB integration requires server credentials in a local .env file and a running MongoDB instance.
- HTTP checks returned 401 for missing and invalid Bearer tokens. Schema checks rejected MIME types outside the allowed list and sizes above 5 MiB. Authenticated HTTP 400 and full upload checks require a Firebase test token and configured storage.
- Full WCAG 2.2 AA audit and authenticated end-to-end upload have not been run.

