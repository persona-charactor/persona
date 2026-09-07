import { createAppServer } from './api/server';
import { getEnv } from './config/env';
import { logger } from './infrastructure/logging/logger';

async function bootstrap() {
  const env = getEnv();
  const app = createAppServer({
    port: env.PORT,
    host: env.HOST
  });

  const { port, host } = await app.listen();
  logger.info({
    message: `Persona Backend API running at http://${host}:${port}`,
    details: {
      environment: env.NODE_ENV,
      database: env.DATABASE_PATH
    }
  });

  const shutdown = async (signal: string) => {
    logger.info({ message: `Received ${signal}. Gracefully shutting down...` });
    try {
      await app.close();
      app.db.close();
      logger.info({ message: 'Backend shutdown complete.' });
      process.exit(0);
    } catch (err) {
      logger.error({
        message: 'Error during shutdown',
        error: err instanceof Error ? err.message : String(err)
      });
      process.exit(1);
    }
  };

  process.on('SIGINT', () => void shutdown('SIGINT'));
  process.on('SIGTERM', () => void shutdown('SIGTERM'));
}

void bootstrap();
