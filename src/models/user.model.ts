// src/models/user.model.ts
import { Schema, model } from 'mongoose';

const userSchema = new Schema({
  _id: { type: String, required: true }, // Firebase UID
  email: { type: String, required: true, unique: true },
  displayName: { type: String },
  photoURL: { type: String },
  twitterProviderId: { type: String },
  // IMPORTANT: These should be encrypted in a real application
  twitterAccessToken: { type: String },
  twitterRefreshToken: { type: String },
}, {
  timestamps: true, // Adds createdAt and updatedAt fields
  _id: false // Prevents Mongoose from creating its own _id
});

const UserModel = model('User', userSchema);

export default UserModel;