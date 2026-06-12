import { Controller, Post, Body } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { LocalAuthGuard } from './guards/local-auth.guards';  

@Controller('auth')
export class AuthController {
  @Post('register')
 async register(@Body() registerDto: RegisterDto) {
    return { message: 'User registered successfully', data: registerDto };
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    return { message: 'User logged in successfully', data: loginDto };
  }
}
