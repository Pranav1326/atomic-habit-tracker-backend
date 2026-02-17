import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';
import habitsRouter from './routes/habits.js';
import entriesRouter from './routes/entries.js';
import userRouter from './routes/user.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('combined'));
// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// Routes
app.use('/habits', habitsRouter);
app.use('/entries', entriesRouter);
app.use('/user', userRouter);

// Error handler
app.use(
  (
    err: Error,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
  }
);

export default app;