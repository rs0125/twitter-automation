// src/app.ts
import express, { Request, Response } from 'express';
import cors from 'cors';
import routes from './routes';

const app = express();

// 1. Core Middleware
app.use(cors()); // Enables requests from other origins (your frontend)
app.use(express.json()); // Parses incoming JSON request bodies
app.use(express.urlencoded({ extended: true })); // Parses URL-encoded data

// 2. API Routes (We will create this file in the next steps)
app.use('/api', routes);

// 3. Health Check Endpoint
app.get('/', (req: Request, res: Response) => {
  res.status(200).json({ message: 'Server is up and running!' });
});

// 4. Global Error Handler (We will create this later)
// import { errorMiddleware } from './middleware/error.middleware';
// app.use(errorMiddleware);

export default app;