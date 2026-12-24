import { Controller, All, Req, Res, Next, OnModuleInit } from '@nestjs/common';
import { createProxyMiddleware, RequestHandler } from 'http-proxy-middleware';
import { ConfigService } from '@nestjs/config';
import type { Response, NextFunction } from 'express';
import * as http from 'http';
import type { AuthenticatedRequest } from '../auth/guards/jwt-auth.guard.js';

@Controller('api/inventory')
export class InventoryController implements OnModuleInit {
  private proxy!: RequestHandler;

  constructor(private readonly configService: ConfigService) {}

  onModuleInit() {
    const target =
      this.configService.get<string>('INVENTORY_SERVICE_URL') ||
      'http://localhost:8000';

    this.proxy = createProxyMiddleware({
      target,
      changeOrigin: true,
      secure: process.env.NODE_ENV === 'production',
      pathRewrite: {
        '^/api/inventory': '',
      },
      proxyTimeout: 30000,
      on: {
        error: (err, req, res) => {
          console.error(
            `[Gateway Proxy Error] Failed to reach Inventory Service: ${err.message}`,
          );
          if (res instanceof http.ServerResponse && !res.headersSent) {
            res.writeHead(502, { 'Content-Type': 'application/json' });
            res.end(
              JSON.stringify({
                statusCode: 502,
                message: 'Bad Gateway: Downstream service is unavailable',
              }),
            );
          }
        },
      },
    });
  }

  @All('*')
  proxyRequest(
    @Req() req: AuthenticatedRequest,
    @Res() res: Response,
    @Next() next: NextFunction,
  ) {
    // At this point, the global JwtAuthGuard has already verified the token
    // and safely injected req.headers['x-user-id'] into the request object.
    // The proxy middleware streams this directly to FastAPI.
    return this.proxy(req, res, next);
  }
}
