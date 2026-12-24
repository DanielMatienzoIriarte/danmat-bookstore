import type { NestExpressApplication } from '@nestjs/platform-express';
import { ConfigService } from '@nestjs/config';
import helmet from 'helmet';

export function configureSecurity(
  app: NestExpressApplication,
  configService: ConfigService,
): void {
  // 1. Apply Helmet security headers natively with full type safety
  app.use(helmet());

  // 2. Configure strict CORS policies for edge clients
  const allowedOriginsRaw = configService.get<string>('ALLOWED_ORIGINS');
  const allowedOrigins = allowedOriginsRaw
    ? allowedOriginsRaw.split(',')
    : ['http://localhost:4200'];

  app.enableCors({
    origin: allowedOrigins,
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
    credentials: true,
  });
}
