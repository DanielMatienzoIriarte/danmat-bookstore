export interface JwtPayload {
  sub: string;
  role?: string;
  [key: string]: any;
}

export interface AuthResponseDto {
  message: string;
}
