import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import compression from 'compression';
import dotenv from 'dotenv';
import apicache from 'apicache';

import connectDB from './config/db.js';
import authRoutes from './routes/auth.routes.js';
import taskRoutes from './routes/task.routes.js';
import healthRoutes from './routes/health.routes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

dotenv.config();

// DB
await connectDB();

const app = express();

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(compression());
app.use(morgan('dev'));

// Cache (optional): cache GET /api/tasks for 2 minutes
const cache = apicache.middleware;
app.use('/api/tasks', cache('2 minutes', (req, res) => res.statusCode === 200, { appendKey: (req) => req.user?._id || 'anon' }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/health', healthRoutes);

// 404 + Error handlers
app.use(notFound);
app.use(errorHandler);

export default app;
