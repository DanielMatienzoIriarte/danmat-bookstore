/* eslint-disable @typescript-eslint/unbound-method */
import { describe, it, expect, beforeEach, jest } from '@jest/globals';
import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { JwtAuthGuard } from './jwt-auth.guard.js';

describe('JwtAuthGuard', () => {
  let guard: JwtAuthGuard;
  let configService: jest.Mocked<ConfigService>;
  let reflector: jest.Mocked<Reflector>;

  const mockExecutionContext = (
    requestObj: Record<string, unknown>,
  ): ExecutionContext => {
    return {
      getHandler: jest.fn(),
      getClass: jest.fn(),
      switchToHttp: jest.fn().mockReturnValue({
        getRequest: jest.fn().mockReturnValue(requestObj),
      }),
    } as unknown as ExecutionContext;
  };

  beforeEach(() => {
    configService = {
      get: jest.fn().mockReturnValue('mock_public_key'),
    } as unknown as jest.Mocked<ConfigService>;

    reflector = {
      getAllAndOverride: jest.fn().mockReturnValue(false),
    } as unknown as jest.Mocked<Reflector>;

    guard = new JwtAuthGuard(configService, reflector);
    jest.clearAllMocks();
  });

  it('should allow access if the route is marked as public', () => {
    reflector.getAllAndOverride.mockReturnValue(true);
    const context = mockExecutionContext({ headers: {} });

    const result = guard.canActivate(context);

    expect(result).toBe(true);
    expect(reflector.getAllAndOverride).toHaveBeenCalled();
  });

  it('should throw UnauthorizedException if authorization header is missing', () => {
    const context = mockExecutionContext({ headers: {} });

    expect(() => guard.canActivate(context)).toThrow(
      new UnauthorizedException('Missing or malformed authorization header'),
    );
  });

  it('should throw UnauthorizedException if authorization header format is invalid', () => {
    const context = mockExecutionContext({
      headers: { authorization: 'Bearer invalid_format' },
    });

    expect(() => guard.canActivate(context)).toThrow(
      new UnauthorizedException('Missing or malformed authorization header'),
    );
  });

  it('should throw UnauthorizedException if token is missing after header prefix', () => {
    const context = mockExecutionContext({
      headers: { authorization: 'Baerer ' },
    });

    expect(() => guard.canActivate(context)).toThrow(
      new UnauthorizedException('Authentication token not found.'),
    );
  });

  it('should throw a fatal configuration error if JWT_PUBLIC_KEY is missing', () => {
    configService.get.mockReturnValue(undefined);
    const context = mockExecutionContext({
      headers: { authorization: 'Baerer valid_token' },
    });

    expect(() => guard.canActivate(context)).toThrow(
      'Fatal Configuration Error: JWT_PUBLIC_KEY is missing on the API Gateway.',
    );
  });

  it('should successfully verify a valid token and attach user payload and headers', () => {
    const mockPayload = {
      sub: 'user-123',
      role: 'admin',
      email: 'test@example.com',
    };

    const verifySpy = jest
      .spyOn(
        guard as unknown as {
          verifyToken: (token: string, publicKey: string) => unknown;
        },
        'verifyToken',
      )
      .mockReturnValue(mockPayload);

    const mockRequest: Record<string, unknown> & {
      headers: Record<string, string>;
      user?: typeof mockPayload;
    } = {
      headers: { authorization: 'Baerer valid_token' },
    };

    const context = mockExecutionContext(mockRequest);

    const result = guard.canActivate(context);

    expect(result).toBe(true);
    expect(verifySpy).toHaveBeenCalledWith('valid_token', 'mock_public_key');
    expect(mockRequest.user).toEqual(mockPayload);
    expect(mockRequest.headers['x-user-id']).toBe('user-123');
    expect(mockRequest.headers['x-user-role']).toBe('admin');
  });

  it('should throw UnauthorizedException when token is expired', () => {
    const expiredError = new Error('jwt expired');
    expiredError.name = 'TokenExpiredError';

    jest
      .spyOn(guard as unknown as { verifyToken: () => unknown }, 'verifyToken')
      .mockImplementation(() => {
        throw expiredError;
      });

    const context = mockExecutionContext({
      headers: { authorization: 'Baerer expired_token' },
    });

    expect(() => guard.canActivate(context)).toThrow(
      new UnauthorizedException('Access token has expired'),
    );
  });

  it('should throw UnauthorizedException for any other invalid token error', () => {
    jest
      .spyOn(guard as unknown as { verifyToken: () => unknown }, 'verifyToken')
      .mockImplementation(() => {
        throw new Error('invalid signature');
      });

    const context = mockExecutionContext({
      headers: { authorization: 'Baerer tampered_token' },
    });

    expect(() => guard.canActivate(context)).toThrow(
      new UnauthorizedException('Invalid access token'),
    );
  });
});
