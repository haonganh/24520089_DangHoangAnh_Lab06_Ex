# Engineering guardrails for Excercise_1

- **Scope:** Every file for this exercise stays inside `Excercise_1/`. Preserve `Excercise_0/`.
- **Storage:** Never install or use `gridfs-stream` or `multer-gridfs-storage`; never store binary buffers in MongoDB. Sign direct PUT uploads with `@aws-sdk/client-s3` and `@aws-sdk/s3-request-presigner`.
- **Secrets:** R2/S3 access key, secret key, bucket and Cloudinary API secret are server-side `process.env` values. Never expose them through `VITE_*`, JSON responses, or frontend bundles.
- **Server:** Use Express 5 native async handlers and Mongoose 8 with `async/await`. No Mongoose 5 callbacks, `useNewUrlParser`, or `useUnifiedTopology`.
- **Auth and validation:** `verifyFirebaseToken` checks Bearer ID tokens; missing/invalid tokens return 401. Zod accepts only JPEG, PNG or WebP, sizes at most 5 MiB; invalid requests return 400. Bind presigned `ContentType` and use 120-second expiry (always at most 300 seconds).
- **Optional avatar proxy:** If proxying files, use `multer >= 2.3.0`, a 5 MiB memory limit and binary magic-byte validation.
- **Frontend and accessibility:** Use browser `File`, `Blob` and `fetch`/`XMLHttpRequest`, never Node `form-data`. Pair each file input with a `useId()` label, announce progress and errors, disable controls during upload, retain keyboard access and visible focus in line with WCAG 2.2 AA.
- **Git:** Complete and verify tasks in order, with one atomic Conventional Commit per task; push each commit to the configured remote.
