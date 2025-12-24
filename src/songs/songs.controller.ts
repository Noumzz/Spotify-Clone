import { connection } from './../common/middleware/constants/connection';
import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  HttpException,
  HttpStatus,
  Inject,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { SongsService } from './songs.service';
import { CreateSongDTO } from './dto/create-song.dto';
import type { Connection } from 'src/common/middleware/constants/connection';
import { Song } from './dto/song.entity';
import { EditSongDto } from './dto/edit-song.dto';
import { Pagination } from 'nestjs-typeorm-paginate';
import { ArtistGuard } from 'src/auth/artist-guard';

@Controller('songs')
export class SongsController {
  constructor(
    private songsServie: SongsService,
    @Inject('CONNECTION')
    private connection: Connection,
  ) {
    //console.log(this.connection);
  }
  @Get()
  getSongs(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe)
    page: number = 1,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe)
    limit: number = 10,
  ): Promise<Pagination<Song>> {
    limit = limit > 100 ? 100 : limit;
    return this.songsServie.paginate({ page, limit });
  }

  @Get(':id')
  getSongById(
    @Param(
      'id',
      new ParseIntPipe({ errorHttpStatusCode: HttpStatus.NOT_ACCEPTABLE }),
    )
    id: number,
  ) {
    return this.songsServie.findOne(id);
  }

  @Post()
  @UseGuards(ArtistGuard)
  addSong(@Body() dto: CreateSongDTO, @Req() request) {
    console.log('User', request.user);
    return this.songsServie.create(dto);
  }

  @Put(':id')
  editSong(@Param('id') id: number, @Body() dto: EditSongDto) {
    return this.songsServie.editSong(id, dto);
  }

  @Delete(':id')
  deleteSong(@Param('id') id: number) {
    return this.songsServie.remove(id);
  }
}
