import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { getFirebaseAuth } from '../lib/firebase';
import { CredentialSchema, RegistrationSchema } from '../types/auth';

export function AuthDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const emailId = useId(), passwordId = useId(), usernameId = useId();
  const [register, setRegister] = useState(false), [message, setMessage] = useState(''), [busy, setBusy] = useState(false);
  useEffect(() => { const dialog = ref.current; if (!dialog) return; if (open && !dialog.open) dialog.showModal(); else if (!open && dialog.open) dialog.close(); }, [open]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const auth = getFirebaseAuth();
    if (!auth) { setMessage('Firebase authentication is not configured.'); return; }
    const data = new FormData(event.currentTarget);
    const raw = { email: data.get('email'), password: data.get('password'), username: data.get('username') };
    const parsed = register ? RegistrationSchema.safeParse(raw) : CredentialSchema.safeParse(raw);
    if (!parsed.success) { setMessage(parsed.error.issues[0]?.message ?? 'Check your details.'); return; }
    setBusy(true); setMessage('');
    try {
      if (register) {
        const registration = RegistrationSchema.safeParse(raw);
        if (!registration.success) { setMessage('Check your registration details.'); return; }
        const credential = await createUserWithEmailAndPassword(auth, registration.data.email, registration.data.password);
        await updateProfile(credential.user, { displayName: registration.data.username });
      } else await signInWithEmailAndPassword(auth, parsed.data.email, parsed.data.password);
      onClose();
    } catch { setMessage('Authentication failed. Check your details and try again.'); }
    finally { setBusy(false); }
  }
  return <dialog ref={ref} onClose={onClose} aria-labelledby="auth-dialog-title"><div className="dialog-head"><div><span className="eyebrow">COMMUNITY ACCOUNT</span><h2 id="auth-dialog-title">{register ? 'Create account' : 'Sign in'}</h2></div><button type="button" aria-label="Close account dialog" onClick={onClose}>✕</button></div><form onSubmit={event => void submit(event)}>{register && <div className="field"><label htmlFor={usernameId}>Username</label><input id={usernameId} name="username" autoComplete="username" minLength={2} maxLength={40} required /></div>}<div className="field"><label htmlFor={emailId}>Email</label><input id={emailId} name="email" type="email" autoComplete="email" required /></div><div className="field"><label htmlFor={passwordId}>Password</label><input id={passwordId} name="password" type="password" minLength={8} autoComplete={register ? 'new-password' : 'current-password'} required /></div><p role="alert">{message}</p><button className="primary" type="submit" disabled={busy}>{busy ? 'Please wait…' : register ? 'Create account' : 'Sign in'}</button></form><button className="switch-mode" type="button" onClick={() => { setRegister(!register); setMessage(''); }}>{register ? 'Already have an account? Sign in' : 'New here? Create an account'}</button></dialog>;
}
