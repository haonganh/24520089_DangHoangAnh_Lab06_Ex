import { z } from 'zod';
const ConfigSchema = z.object({ MONGODB_URI: z.string().min(1), R2_ACCOUNT_ID: z.string().min(1), R2_ACCESS_KEY_ID: z.string().min(1), R2_SECRET_ACCESS_KEY: z.string().min(1), R2_BUCKET: z.string().min(1), CDN_BASE_URL: z.url(), FIREBASE_PROJECT_ID: z.string().min(1), FIREBASE_CLIENT_EMAIL: z.email(), FIREBASE_PRIVATE_KEY: z.string().min(1) });
export function serverConfig() { return ConfigSchema.parse(process.env); }
