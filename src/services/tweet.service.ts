// src/services/tweet.service.ts
import TweetModel, { TweetInput } from '../models/tweet.model';

export const createTweet = async (input: TweetInput) => {
  return TweetModel.create(input);
};

export const findTweetsByUserId = async (userId: string, status?: string) => {
  const query: { userId: string; status?: string } = { userId };
  if (status) {
    query.status = status;
  }
  return TweetModel.find(query).sort({ scheduledAt: -1 });
};