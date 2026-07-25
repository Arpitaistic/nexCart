import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import pino from 'pino';

const logger = pino();
const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  logger.info({ req: { method: req.method, url: req.url } }, 'incoming request');
  next();
});

// Domain modules (routes will be mounted here)
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Basic Error handler
app.use((err, req, res, next) => {
  logger.error(err);
  res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: err.message } });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  logger.info(`NexCart modular monolith started on port ${PORT}`);
});
