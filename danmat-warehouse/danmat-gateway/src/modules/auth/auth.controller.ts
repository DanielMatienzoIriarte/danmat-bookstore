import { Body, Controller, Post } from '@nestjs/common';
import { Public } from '../../common/decorators/public.decorator.js';

@Controller('api/auth')
export class AuthController {
  @Public()
  @Post('login')
  login(@Body() body: Record<string, unknown>): { message: string } {
    return { message: 'Login endpoint reached without token' };
  }

  @Public()
  @Post('register')
  register(@Body() body: Record<string, unknown>): { message: string } {
    return { message: 'Register endpoint reached without token' };
  }
}
