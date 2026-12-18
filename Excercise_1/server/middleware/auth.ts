import type { Request, Response, NextFunction } from 'express';
import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { serverConfig } from '../config';

declare global { namespace Express { interface Request { user?: { uid: string } } } }
export async function verifyFirebaseToken(req: Request, res: Response, next: NextFunction): Promise<void> {
  const match = /^Bearer (.+)$/.exec(req.header('authorization') ?? '');
  if (!match) { res.status(401).json({ error: 'Unauthorized' }); return; }
  try {
    if (!getApps().length) { const config = serverConfig(); initializeApp({ credential: cert({ projectId: config.FIREBASE_PROJECT_ID, clientEmail: config.FIREBASE_CLIENT_EMAIL, privateKey: config.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n') }) }); }
    const decoded = await getAuth().verifyIdToken(match[1]);
    req.user = { uid: decoded.uid }; next();
  } catch { res.status(401).json({ error: 'Unauthorized' }); }
}
