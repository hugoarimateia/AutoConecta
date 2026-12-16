import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import apiRoutes from './routes';
import { getAllowedOrigins, csrfAndOriginProtection } from './middlewares/csrf.middleware';
import { errorMiddleware } from './middlewares/error.middleware';
import { releaseRequestDbClient } from './config/database';
import { getRuntimeEnv, runWithRuntimeContext } from './config/runtime';

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);

  // Contexto por requisição para isolar cliente PostgreSQL/Hyperdrive e liberar conexões ao término
  app.use((_req, res, next) => {
    const bindings = getRuntimeEnv();
    runWithRuntimeContext(bindings, () => {
      let cleaned = false;
      const cleanup = () => {
        if (cleaned) return;
        cleaned = true;
        void releaseRequestDbClient();
      };
      res.once('finish', cleanup);
      res.once('close', cleanup);
      next();
    });
  });

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'same-site' },
    })
  );

  const corsMiddleware = cors((req, callback) => {
    const expressReq = req as express.Request;
    const allowedOrigins = getAllowedOrigins(expressReq);
    const origin = expressReq.get('origin');
    if (!origin || allowedOrigins.has(origin)) {
      callback(null, { origin: true, credentials: true });
      return;
    }
    callback(null, { origin: false, credentials: true });
  });

  app.use(corsMiddleware);

  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());
  app.use(csrfAndOriginProtection);

  // Impede cache compartilhado ou público em respostas da API
  app.use('/api', (_req, res, next) => {
    res.setHeader('Cache-Control', 'private, no-store, no-cache, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    next();
  });

  app.use('/api', apiRoutes);

  app.use((_req, res) => {
    res.status(404).json({ error: 'Rota não encontrada.', code: 'NOT_FOUND' });
  });

  app.use(errorMiddleware);

  return app;
}
