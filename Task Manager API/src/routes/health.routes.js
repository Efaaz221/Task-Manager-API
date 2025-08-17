import { Router } from 'express';
import mongoose from 'mongoose';

const router = Router();

router.get('/', (req, res) => {
  const stateMap = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  const dbState = stateMap[mongoose.connection.readyState] || 'unknown';
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    db: dbState
  });
});

export default router;
