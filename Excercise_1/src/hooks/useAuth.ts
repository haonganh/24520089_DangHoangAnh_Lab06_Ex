import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { z } from 'zod';
import { getFirebaseAuth } from '../lib/firebase';

const AuthUserSchema = z.object({ uid: z.string().min(1), email: z.email().nullable() });
export type AuthUser = z.infer<typeof AuthUserSchema>;
export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    return onAuthStateChanged(auth, raw => {
      if (!raw) { setUser(null); return; }
      const parsed = AuthUserSchema.safeParse({ uid: raw.uid, email: raw.email });
      setUser(parsed.success ? parsed.data : null);
    });
  }, []);
  return { user };
}
