import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDTO } from './dto/create-user.dto';
import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import bcrypt from 'node_modules/bcryptjs';
import { SigninDTO } from 'src/auth/dto/signin-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}
  async create(dto: CreateUserDTO) {
    const user = new User();
    user.firstName = dto.firstName;
    user.lastName = dto.lastName;
    user.email = dto.email;
    const salt = await bcrypt.genSalt(2);
    user.password = await bcrypt.hash(dto.password, salt);

    return await this.userRepo.save(user);
  }

  async findOne(dto: SigninDTO) {
    const user = await this.userRepo.findOneBy({ email: dto.email });
    if (!user) {
      throw new UnauthorizedException('No user with this email exists');
    }
    return user;
  }
}
