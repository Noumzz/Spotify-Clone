import { Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateSongDTO } from './dto/create-song.dto';
import { ExceptionsHandler } from '@nestjs/core/exceptions/exceptions-handler';

@Injectable()
export class SongsService {
  private readonly songs: any[] = [];

  create(dto: CreateSongDTO) {
    this.songs.push(dto);
    return this.songs;
  }
  findAll() {
    throw new UnauthorizedException();
    return this.songs;
  }
}
