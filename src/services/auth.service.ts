// src/services/auth.service.ts
import UserModel from '../models/user.model';
import admin from 'firebase-admin';

export const syncUser = async (decodedToken: admin.auth.DecodedIdToken) => {
  const { uid, email, name, picture } = decodedToken;

  // 'upsert' creates the document if it doesn't exist
  const user = await UserModel.findByIdAndUpdate(
    uid,
    { email, displayName: name, photoURL: picture },
    { upsert: true, new: true }
  );
  return user;
};