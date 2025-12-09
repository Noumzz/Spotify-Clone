import {
  Body,
  Controller,
  Delete,
  Get,
  HttpException,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { SongsService } from './songs.service';
import { CreateSongDTO } from './dto/create-song.dto';
import { error } from 'console';

@Controller('songs')
export class SongsController {
  constructor(private songsServie: SongsService) {}
  @Get()
  getSongs() {
    try {
      return this.songsServie.findAll();
    } catch (e) {
      throw new HttpException(
        'Server Error',
        HttpStatus.INTERNAL_SERVER_ERROR,
        {
          cause: e,
        },
      );
    }
  }

  @Get(':id')
  getSongById(
    @Param(
      'id',
      new ParseIntPipe({ errorHttpStatusCode: HttpStatus.NOT_ACCEPTABLE }),
    )
    id: number,
  ) {
    return `Get Song by id type ${typeof id}`;
  }

  @Post()
  addSong(@Body() dto: CreateSongDTO) {
    return this.songsServie.create(dto);
  }

  @Put(':id')
  editSong() {
    return 'Edit Song';
  }

  @Delete(':id')
  deleteSong() {
    return 'DeleteSong';
  }
}
