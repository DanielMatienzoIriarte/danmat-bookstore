export interface GatewayAuthenticatedRequest extends Request {
  headers: Request['headers'] & {
    'x-user-id'?: string;
    'x-user-role'?: string;
  };
  user?: {
    id: string;
    role?: string;
  };
}