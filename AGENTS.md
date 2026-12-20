# AGENTS.md – Linux Foundation AAIF Standard Configuration

## Approved Technology Stack
- Frontend: React 19, TypeScript strict mode, Zod v4
- Backend: Express 5, Mongoose 8, Cloudflare R2 / AWS S3 Presigner

## Mandatory Verification Pipeline
1. Run `npm run typecheck` (`tsc --noEmit`) with 0 errors
2. Run `npm run lint` (ESLint) with 0 errors
3. Run `npm run test` (Vitest full unit test suite)
4. Run `npx playwright test` (E2E accessibility & interaction tests)

## Strictly Forbidden Patterns
- DO NOT import `gridfs-stream` or `multer-gridfs-storage`
- DO NOT invoke legacy `ReactDOM.render`
- DO NOT use Firebase v8 client SDK
- DO NOT commit plaintext secrets, private keys, or Heroku URLs
