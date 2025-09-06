// src/routes/tweet.routes.ts
import { Router } from 'express';
import { createTweetHandler, getTweetsHandler } from '../controllers/tweet.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// Protect all tweet routes
router.use(authMiddleware);

router.post('/', createTweetHandler);
router.get('/', getTweetsHandler);

export default router;