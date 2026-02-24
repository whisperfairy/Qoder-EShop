import express from 'express';
import cors from 'cors';
import config from './config';
import routes from './routes';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler';
import { requestLogger } from './middlewares/requestLogger';

const app = express();

/**
 * Middlewares
 */
// CORS
app.use(cors({
  origin: config.corsOrigin,
  credentials: true,
}));

// Body Parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request Logger
app.use(requestLogger);

/**
 * Routes
 */
app.use(`${config.apiPrefix}/${config.apiVersion}`, routes);

/**
 * Error Handlers
 */
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
