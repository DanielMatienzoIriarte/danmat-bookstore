import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module.js';
import { configureSecurity } from './config/security.config.js';
import type { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap(): Promise<void> {
  const logger = new Logger('Bootstrap');

  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    bodyParser: false, // Preserves raw stream proxying for http-proxy-middleware
  });

  const configService = app.get<ConfigService>(ConfigService);
  const port = configService.get<number>('PORT', 3000);

  configureSecurity(app, configService);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.enableShutdownHooks();

  await app.listen(port);
  logger.log(`API Gateway perimeter defense running securely on port ${port}`);
}

bootstrap().catch((error: unknown) => {
  const errorMessage = error instanceof Error ? error.message : String(error);
  console.error('Fatal error during API Gateway startup:', errorMessage);
  process.exit(1);
});
