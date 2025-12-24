import { User } from 'src/users/user.entity';
import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { DevConfigService } from './providers/DevConfigService';
import { AuthGuard } from '@nestjs/passport';
import { JwtGuard } from './auth/jwt-guard';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private devConfigService: DevConfigService,
  ) {
    //  console.log(this.devConfigService.getDbHost());
  }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Get('profile')
  @UseGuards(JwtGuard)
  getProfile(@Req() request) {
    return request.user;
  }
}
