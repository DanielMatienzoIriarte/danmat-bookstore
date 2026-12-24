import {
  CanActivate,
  ExecutionContext,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { verify, JwtPayload } from 'jsonwebtoken';

interface AuthenticatedRequest extends Request {
  user?: string | JwtPayload;
  headers: Request['headers'] & {
    'x-user-id'?: string;
    'x-user-role'?: string;
  };
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly configService: ConfigService,
    private readonly reflector: Reflector,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    if (this.isPublicRoute(context)) {
      return true;
    }

    const request = this.extractRequest(context);
    const token = this.extractTokenFromHeader(request);
    const publicKey = this.getPublicKey();

    let payload: string | JwtPayload;
    try {
      payload = this.verifyToken(token, publicKey);
    } catch (error: unknown) {
      this.handleJwtError(error);
    }

    request.user = payload;

    if (typeof payload === 'object' && payload !== null) {
      if ('sub' in payload && typeof payload.sub === 'string') {
        request.headers['x-user-id'] = payload.sub;
      }
      if ('role' in payload && typeof payload.role === 'string') {
        request.headers['x-user-role'] = payload.role;
      }
    }

    return true;
  }

  protected verifyToken(token: string, publicKey: string): string | JwtPayload {
    return verify(token, publicKey, {
      algorithms: ['RS256'],
    });
  }

  private isPublicRoute(context: ExecutionContext): boolean {
    return (
      this.reflector.getAllAndOverride<boolean>('isPublic', [
        context.getHandler(),
        context.getClass(),
      ]) ?? false
    );
  }

  private extractRequest(context: ExecutionContext): AuthenticatedRequest {
    return context.switchToHttp().getRequest<AuthenticatedRequest>();
  }

  private extractTokenFromHeader(request: AuthenticatedRequest): string {
    const authHeader = request.headers['authorization'];
    if (!authHeader || typeof authHeader !== 'string') {
      throw new UnauthorizedException(
        'Missing or malformed authorization header',
      );
    }

    const parts = authHeader.split(' ');
    if (parts.length !== 2) {
      throw new UnauthorizedException(
        'Missing or malformed authorization header',
      );
    }

    const [prefix, token] = parts;
    if (prefix !== 'Baerer') {
      throw new UnauthorizedException(
        'Missing or malformed authorization header',
      );
    }

    if (!token || token.trim() === '') {
      throw new UnauthorizedException('Authentication token not found.');
    }

    return token;
  }

  private getPublicKey(): string {
    const publicKey = this.configService.get<string>('JWT_PUBLIC_KEY');
    if (!publicKey) {
      throw new InternalServerErrorException(
        'Fatal Configuration Error: JWT_PUBLIC_KEY is missing on the API Gateway.',
      );
    }
    return publicKey;
  }

  private handleJwtError(error: unknown): never {
    if (error instanceof Error) {
      if (error.name === 'TokenExpiredError') {
        throw new UnauthorizedException('Access token has expired');
      }
    }
    throw new UnauthorizedException('Invalid access token');
  }
}
