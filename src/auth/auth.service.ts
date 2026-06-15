import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { ConflictException } from '@nestjs/common';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const { username, email, password} = registerDto;
    const existingUser = await this.usersRepository.findOne({ where: { email }  });
    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    const newUser = this.usersRepository.create({
      name: username,
      email: email,
      password: hashedPassword,
    });

    await this.usersRepository.save(newUser);

    const { password: _, ...result } = newUser;
    return result;
  }

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersRepository.findOne({ 
        where: { email },
        select: {
            id: true,
            email: true,
            password: true,
            name: true
        } 
    });

    if (user && (await bcrypt.compare(pass, user.password))) {
      const { password, ...result } = user;
      return result;
    }
    return null; // Akan otomatis nge-throw Unauthorized di LocalStrategy
  }

  async login(user: any) {
    // Bikin payload buat JWT (biasanya isinya identifier unik kayak ID dan Email)
    const payload = { email: user.email, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
