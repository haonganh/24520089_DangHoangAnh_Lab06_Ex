import express from 'express';
import cors from 'cors';
import { mediaRouter } from './routes/media';
import { errorHandler } from './middleware/errorHandler';
export const app = express();
app.use(cors({ origin: process.env.FRONTEND_ORIGIN ?? 'http://127.0.0.1:5173' }));
app.use(express.json({ limit: '32kb' }));
app.use('/api/v2/media', mediaRouter);
app.use(errorHandler);
