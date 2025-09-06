// src/routes/auth.routes.ts
import { Router } from 'express';
import { syncUserHandler } from '../controllers/auth.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// This route is protected. It requires a valid token to sync the user.
router.post('/sync', authMiddleware, syncUserHandler);

export default router;