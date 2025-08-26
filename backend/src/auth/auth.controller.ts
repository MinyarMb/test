import { Body, Controller, Get, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';

@Controller('auth') // => prefixe /auth
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  // Test rapide: GET /auth/ping
  @Get('ping')
  ping() {
    return { ok: true };
  }

  // Inscription: POST /auth/register
  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.auth.register(dto.email, dto.password, dto.name);
  }
}
