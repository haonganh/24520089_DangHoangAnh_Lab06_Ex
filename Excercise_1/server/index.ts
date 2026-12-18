import 'dotenv/config';
import mongoose from 'mongoose';
import { app } from './app';
import { serverConfig } from './config';
const config = serverConfig();
await mongoose.connect(config.MONGODB_URI);
app.listen(Number(process.env.PORT ?? 3000));
