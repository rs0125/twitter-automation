// src/controllers/auth.controller.ts
import { Request, Response, NextFunction } from 'express';
import { syncUser } from '../services/auth.service';

export const syncUserHandler = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await syncUser((req as any).user);
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};