import 'express';

declare global {
  namespace Express {
    interface CustomHeaders {
      'x-user-id'?: string;
      'x-user-role'?: string;
    }

    interface Request {
      headers: import('http').IncomingHttpHeaders & CustomHeaders;
      user?: {
        id: string;
        role?: string;
      };
    }
  }
}
