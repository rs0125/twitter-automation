// src/controllers/tweet.controller.ts
import { Request, Response, NextFunction } from 'express';
import { createTweet, findTweetsByUserId } from '../services/tweet.service';
import { TweetInput } from '../models/tweet.model';

export const createTweetHandler = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).user.uid;
    const tweetInput: TweetInput = { ...req.body, userId };
    const tweet = await createTweet(tweetInput);
    res.status(201).json(tweet);
  } catch (error) {
    next(error);
  }
};

export const getTweetsHandler = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).user.uid;
    const status = req.query.status as string | undefined;
    const tweets = await findTweetsByUserId(userId, status);
    res.status(200).json(tweets);
  } catch (error) {
    next(error);
  }
};