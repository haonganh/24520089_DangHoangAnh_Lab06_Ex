import { Router, type Request, type Response } from 'express';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { z } from 'zod';
import { randomUUID } from 'node:crypto';
import { verifyFirebaseToken } from '../middleware/auth';
import { serverConfig } from '../config';
export const mediaRouter = Router();
export const SignRequestSchema = z.object({ mimeType: z.enum(['image/jpeg', 'image/png', 'image/webp']), size: z.number().int().positive().max(5 * 1024 * 1024) });
mediaRouter.post('/sign', verifyFirebaseToken, async (req: Request, res: Response) => {
  const parsed = SignRequestSchema.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: 'Invalid media request' }); return; }
  const config = serverConfig(); const { mimeType } = parsed.data;
  const extension = mimeType === 'image/jpeg' ? 'jpg' : mimeType.split('/')[1];
  const key = `evidence/${req.user!.uid}/${Date.now()}-${randomUUID()}.${extension}`;
  const s3 = new S3Client({ region: 'auto', endpoint: `https://${config.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`, credentials: { accessKeyId: config.R2_ACCESS_KEY_ID, secretAccessKey: config.R2_SECRET_ACCESS_KEY } });
  const command = new PutObjectCommand({ Bucket: config.R2_BUCKET, Key: key, ContentType: mimeType });
  const uploadUrl = await getSignedUrl(s3, command, { expiresIn: 120 });
  const publicUrl = `${config.CDN_BASE_URL.replace(/\/$/, '')}/${key}`;
  res.json({ uploadUrl, publicUrl });
});
