import { Controller, Post, Body } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Controller('auth')
export class AuthController {
  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return { message: 'User registered successfully', data: registerDto };
  }

  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return { message: 'User logged in successfully', data: loginDto };
  }
}
