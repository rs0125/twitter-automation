// src/routes/index.ts
import { Router } from 'express';
import authRoutes from './auth.routes';
import tweetRoutes from './tweet.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/tweets', tweetRoutes);

export default router;