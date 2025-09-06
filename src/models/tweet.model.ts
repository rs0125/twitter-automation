// src/models/tweet.model.ts
import { Schema, model, Document } from 'mongoose';

export interface TweetInput {
  userId: string;
  content: string;
  mediaUrls?: string[];
  scheduledAt: Date;
}

export interface TweetDocument extends TweetInput, Document {
  status: 'draft' | 'scheduled' | 'posted' | 'failed';
  postedAt?: Date;
  postedTweetId?: string;
  analytics?: {
    impressions: number;
    likes: number;
    retweets: number;
    replies: number;
    lastRefreshed: Date;
  };
  errorMessage?: string;
}

const tweetSchema = new Schema<TweetDocument>({
  userId: { type: String, ref: 'User', required: true },
  content: { type: String, required: true, maxlength: 280 },
  mediaUrls: [{ type: String }],
  status: {
    type: String,
    enum: ['draft', 'scheduled', 'posted', 'failed'],
    default: 'scheduled',
  },
  scheduledAt: { type: Date, required: true },
  postedAt: { type: Date },
  postedTweetId: { type: String },
  analytics: {
    impressions: { type: Number, default: 0 },
    likes: { type: Number, default: 0 },
    retweets: { type: Number, default: 0 },
    replies: { type: Number, default: 0 },
    lastRefreshed: { type: Date },
  },
  errorMessage: { type: String },
}, {
  timestamps: true,
});

const TweetModel = model<TweetDocument>('Tweet', tweetSchema);

export default TweetModel;