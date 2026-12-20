import express from 'express';
import cors from 'cors';
import { applicationRoutes } from './routes.js';

export function createApp(repository, clientOrigin = 'http://localhost:5173') {
  const app = express();
  app.disable('x-powered-by');
  app.use(cors({ origin: clientOrigin }));
  app.use(express.json({ limit: '32kb' }));
  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
  app.use('/api/applications', applicationRoutes(repository));
  app.use((_req, res) => res.status(404).json({ message: 'Route not found.' }));
  app.use((error, _req, res, _next) => {
    if (error.type === 'entity.parse.failed') {
      return res.status(400).json({ message: 'Invalid JSON body.' });
    }
    if (error.type === 'entity.too.large') {
      return res.status(413).json({ message: 'Request is too large.' });
    }
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Invalid application data.' });
    }
    console.error(error.message);
    res.status(500).json({ message: 'Something went wrong. Please try again.' });
  });
  return app;
}
