import { useId, useState, type FormEvent } from 'react';
import { z } from 'zod';
import { getFirebaseAuth } from '../lib/firebase';

const SignedResponse = z.object({ uploadUrl: z.url(), publicUrl: z.url() });
const allowed = new Set(['image/jpeg', 'image/png', 'image/webp']);
const maxSize = 5 * 1024 * 1024;
function putWithProgress(url: string, file: File, onProgress: (value: number) => void): Promise<void> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest(); xhr.open('PUT', url); xhr.setRequestHeader('Content-Type', file.type);
    xhr.upload.onprogress = event => { if (event.lengthComputable) onProgress(Math.round(event.loaded / event.total * 100)); };
    xhr.onload = () => xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error('Storage upload failed.'));
    xhr.onerror = () => reject(new Error('Storage network error.'));
    xhr.send(file);
  });
}
export function MediaUpload({ onComplete }: { onComplete?: () => void }) {
  const fileInputId = useId(), captionId = useId();
  const [file, setFile] = useState<File | null>(null), [caption, setCaption] = useState('');
  const [uploading, setUploading] = useState(false), [progress, setProgress] = useState(0), [status, setStatus] = useState('');
  function handleUpload(event: React.ChangeEvent<HTMLInputElement>) { const selected = event.target.files?.[0] ?? null; setFile(selected); setStatus(selected && (!allowed.has(selected.type) || selected.size > maxSize) ? 'Choose a JPEG, PNG or WebP image under 5 MB.' : ''); }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!file || !allowed.has(file.type) || file.size > maxSize) { setStatus('Choose a JPEG, PNG or WebP image under 5 MB.'); return; }
    const auth = getFirebaseAuth(); const idToken = await auth?.currentUser?.getIdToken();
    if (!idToken) { setStatus('Sign in before uploading evidence.'); return; }
    const api = import.meta.env.VITE_API_URL;
    if (!api) { setStatus('The API URL is not configured.'); return; }
    const root = api.replace(/\/$/, ''); setUploading(true); setProgress(0); setStatus('Requesting secure upload URL…');
    try {
      const sign = await fetch(`${root}/api/v2/media/sign`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${idToken}` }, body: JSON.stringify({ mimeType: file.type, size: file.size }) });
      if (!sign.ok) throw new Error(`Signing failed (${sign.status}).`);
      const signed = SignedResponse.safeParse(await sign.json()); if (!signed.success) throw new Error('Invalid signing response.');
      setStatus('Uploading image…'); await putWithProgress(signed.data.uploadUrl, file, setProgress);
      setStatus('Saving post…');
      const saved = await fetch(`${root}/api/v2/posts`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${idToken}` }, body: JSON.stringify({ caption, username: auth?.currentUser?.displayName ?? auth?.currentUser?.email ?? 'Community member', mediaUrl: signed.data.publicUrl }) });
      if (!saved.ok) throw new Error(`Post save failed (${saved.status}).`);
      setStatus('Evidence submitted successfully.'); setCaption(''); setFile(null); onComplete?.();
    } catch (error) { setStatus(error instanceof Error ? error.message : 'Upload failed.'); }
    finally { setUploading(false); }
  }
  return <form onSubmit={event => void submit(event)}><div className="field"><label htmlFor={captionId}>Evidence caption</label><textarea id={captionId} value={caption} onChange={event => setCaption(event.target.value)} required minLength={1} maxLength={2000} disabled={uploading} /></div><div className="field"><label htmlFor={fileInputId}>Upload Verified Evidence</label><input id={fileInputId} type="file" accept="image/jpeg,image/png,image/webp" onChange={handleUpload} disabled={uploading} required /></div><div role="progressbar" aria-label="Upload progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} className="upload-progress"><span style={{ width: `${progress}%` }} /></div><p role="status" aria-live="polite">{status}</p><button className="primary" type="submit" disabled={uploading}>{uploading ? 'Uploading…' : 'Submit evidence'}</button></form>;
}
