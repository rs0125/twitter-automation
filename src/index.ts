import mongoose from 'mongoose';
import app from './app';
import config from './config';

const PORT = config.port || 5001;

mongoose.connect(config.databaseUrl)
  .then(() => {
    console.log('✅ Database connected successfully');
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Database connection error', err);
    process.exit(1);
  });