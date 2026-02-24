import app from './app';
import config from './config';
import logger from './utils/logger';

/**
 * Start Server
 */
const startServer = () => {
  const port = config.port;

  app.listen(port, () => {
    logger.info(`🚀 BFF Server started successfully`);
    logger.info(`📍 Environment: ${config.nodeEnv}`);
    logger.info(`🌐 Server running on: http://localhost:${port}`);
    logger.info(`📡 API Endpoint: http://localhost:${port}${config.apiPrefix}/${config.apiVersion}`);
    logger.info(`💚 Health Check: http://localhost:${port}${config.apiPrefix}/${config.apiVersion}/health`);
  });
};

/**
 * Graceful Shutdown
 */
const gracefulShutdown = (signal: string) => {
  logger.info(`${signal} received, shutting down gracefully...`);
  process.exit(0);
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

/**
 * Start the server
 */
startServer();
