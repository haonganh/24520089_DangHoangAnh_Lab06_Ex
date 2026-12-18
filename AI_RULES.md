# Engineering guardrails

- **React 19:** Mount only with `createRoot` from `react-dom/client` inside `<StrictMode>`. Never use `ReactDOM.render`.
- **Types and runtime:** Enable TypeScript strict mode; use zero `any`. Validate every external API and realtime payload with Zod v4 `safeParse` before storing it.
- **Auth and secrets:** Use Firebase v10+ Modular SDK imports only. Subscribe to `onAuthStateChanged` once on mount and clean up the listener; never depend on `[user, username]` or another changing input. Read all keys and configuration from `import.meta.env.VITE_*`; never commit credentials.
- **Forms and APIs:** Use browser `FormData`. Do not install Node `form-data` or set multipart boundary headers manually. Submit with native `<form onSubmit>`.
- **Realtime:** Apply inserted Pusher events as state deltas deduplicated by `_id`. Do not refetch `/posts` for each event. Every effect must call `channel.unbind_all()`, `pusher.unsubscribe('posts')`, and `pusher.disconnect()` on cleanup.
- **WCAG 2.2 AA:** Use semantic HTML. Never use `<center>` or clickable `<div>`. Use native `<dialog>` for modals and pair `useId()` field IDs with `<label htmlFor>`. Like, Verify, and Share actions are buttons with dynamic `aria-pressed` and `aria-label`. Keep keyboard access and visible focus.
- **Clean code:** No `console.log` in JSX ternaries, missing `key={post._id}`, or unhandled `postDat` typo.
- **Git:** Finish and verify one task at a time. Make one atomic Conventional Commit (`docs:`, `chore:`, `feat:`, `fix:`, or `refactor:`) per task.
