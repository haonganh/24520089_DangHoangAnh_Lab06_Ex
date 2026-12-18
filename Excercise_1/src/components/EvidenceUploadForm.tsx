import { useId, useState, type FormEvent } from 'react';
import { PostSchema } from '../types/post';
export function EvidenceUploadForm({ onComplete }: { onComplete: () => void }) {
  const captionId = useId(), fileId = useId();
  const [status, setStatus] = useState(''), [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const api = import.meta.env.VITE_API_URL;
    if (!api) { setStatus('Evidence API is not configured.'); return; }
    const form = event.currentTarget; const data = new FormData(form);
    setBusy(true); setStatus('Uploading evidence…');
    try { const response = await fetch(`${api.replace(/\/$/, '')}/posts`, { method: 'POST', body: data }); const raw: unknown = await response.json(); const parsed = PostSchema.safeParse(raw); if (!response.ok || !parsed.success) throw new Error('The server did not confirm the evidence post.'); setStatus('Evidence submitted successfully.'); form.reset(); onComplete(); }
    catch (error) { setStatus(error instanceof Error ? error.message : 'Upload failed. Please try again.'); }
    finally { setBusy(false); }
  }
  return <form onSubmit={event => void submit(event)}><div className="field"><label htmlFor={captionId}>Evidence description</label><textarea id={captionId} name="caption" minLength={5} required rows={4} placeholder="Describe what this evidence shows" /></div><div className="field"><label htmlFor={fileId}>Evidence file</label><input id={fileId} name="media" type="file" accept="image/*,video/*" required /></div><p className="muted">Include only material you have permission to share.</p><p role="status" aria-live="polite">{status}</p><button className="primary" type="submit" disabled={busy}>{busy ? 'Uploading…' : 'Submit evidence'}</button></form>;
}
