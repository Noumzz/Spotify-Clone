import { AuthService } from './auth.service';
import { Body, Controller, Post } from '@nestjs/common';
import { CreateUserDTO } from '../users/dto/create-user.dto';
import { SigninDTO } from './dto/signin-user.dto';
import { UsersService } from 'src/users/users.service';

@Controller('auth')
export class AuthController {
  constructor(
    private authservice: AuthService,
    private usersService: UsersService,
  ) {}
  @Post('signUp')
  signup(@Body() dto: CreateUserDTO) {
    return this.usersService.create(dto);
  }

  @Post('signin')
  signin(@Body() dto: SigninDTO) {
    return this.authservice.signin(dto);
  }
}
