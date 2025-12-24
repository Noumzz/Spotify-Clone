import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/users/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDTO } from '../users/dto/create-user.dto';
import bcrypt from 'node_modules/bcryptjs';
import { SigninDTO } from './dto/signin-user.dto';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';
import { PayloadType } from './types/payload-type';
import { ArtistsService } from 'src/artists/artists.service';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
    private usersService: UsersService,
    private jwtService: JwtService,
    private artistService: ArtistsService,
  ) {}

  async signin(dto: SigninDTO) {
    const user = await this.usersService.findOne(dto);
    const isMatch = await bcrypt.compare(dto.password, user.password);
    if (!isMatch) {
      throw new Error('Password is not correct');
    }
    const payload: PayloadType = { email: user.email, userId: user.id };
    const isArtist = await this.artistService.findArtist(user.id);
    if (isArtist) {
      payload.artistId = user.id;
    }

    return { accessToken: this.jwtService.sign(payload) };
  }
}
