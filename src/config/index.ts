// src/config/index.ts
import dotenv from 'dotenv';
import admin from 'firebase-admin';

dotenv.config();

// Safely parse the service account JSON from the environment variable
const serviceAccountString = process.env.FIREBASE_SERVICE_ACCOUNT;
if (!serviceAccountString) {
  throw new Error('FATAL ERROR: FIREBASE_SERVICE_ACCOUNT is not defined.');
}

try {
  const serviceAccount = JSON.parse(serviceAccountString);

  // Initialize Firebase Admin SDK
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
  console.log('✅ Firebase Admin SDK initialized successfully.');

} catch (error) {
  console.error('❌ Error parsing FIREBASE_SERVICE_ACCOUNT or initializing Firebase:', error);
  process.exit(1);
}

const config = {
  port: process.env.PORT || 5000,
  databaseUrl: process.env.DATABASE_URL || '',
};

if (!config.databaseUrl) {
  console.error("FATAL ERROR: DATABASE_URL is not defined.");
  process.exit(1);
}

export default config;