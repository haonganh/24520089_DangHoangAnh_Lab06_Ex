import { Router, type Request, type Response } from 'express';
import { z } from 'zod';
import { Post } from '../models/Post';
import { verifyFirebaseToken } from '../middleware/auth';
import { serverConfig } from '../config';
export const postsRouter = Router();
const CreatePostSchema = z.object({ username: z.string().trim().min(1).max(80), caption: z.string().trim().min(1).max(2000), mediaUrl: z.url() });
postsRouter.get('/', async (_req: Request, res: Response) => { const posts = await Post.find().sort({ createdAt: -1 }).limit(20).lean(); res.json(posts); });
postsRouter.post('/', verifyFirebaseToken, async (req: Request, res: Response) => {
  const parsed = CreatePostSchema.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: 'Invalid post' }); return; }
  const config = serverConfig(); const base = config.CDN_BASE_URL.replace(/\/$/, '');
  if (!parsed.data.mediaUrl.startsWith(`${base}/evidence/${req.user!.uid}/`)) { res.status(400).json({ error: 'Invalid media URL' }); return; }
  const post = await Post.create({ ...parsed.data, authorUid: req.user!.uid });
  res.status(201).json(post);
});
