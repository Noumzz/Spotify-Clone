import {
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateSongDTO } from './dto/create-song.dto';
import { ExceptionsHandler } from '@nestjs/core/exceptions/exceptions-handler';
import { InjectRepository } from '@nestjs/typeorm';
import { Song } from './dto/song.entity';
import { DeleteResult, Repository, UpdateResult } from 'typeorm';
import { EditSongDto } from './dto/edit-song.dto';
import {
  IPaginationOptions,
  paginate,
  Pagination,
} from 'nestjs-typeorm-paginate';
import { Artist } from 'src/artists/artist.entity';

@Injectable()
export class SongsService {
  constructor(
    @InjectRepository(Song)
    private songRepo: Repository<Song>,
    @InjectRepository(Artist)
    private artist: Repository<Artist>,
  ) {}

  async paginate(options: IPaginationOptions): Promise<Pagination<Song>> {
    const queryBuilder = this.songRepo.createQueryBuilder('c');
    queryBuilder.orderBy('c.releasedDate', 'DESC');
    return paginate<Song>(queryBuilder, options);
  }

  async create(dto: CreateSongDTO): Promise<Song> {
    const newSong = new Song();
    newSong.title = dto.title;
    newSong.releasedDate = dto.releasedDate;
    newSong.duration = dto.duration;
    newSong.lyrics = dto.lyrics;

    // find the aritst based on the ids provided
    const artist = await this.artist.findByIds(dto.artists);
    //set the relationship with artist and songs

    newSong.artists = artist;

    return this.songRepo.save(newSong);
  }

  editSong(id: number, dto: EditSongDto): Promise<UpdateResult> {
    return this.songRepo.update(id, dto);
  }

  findAll(): Promise<Song[]> {
    return this.songRepo.find();
  }

  async findOne(id: number): Promise<Song> {
    const song = await this.songRepo.findOneBy({ id });
    if (!song) {
      throw new NotFoundException();
    }
    return song;
  }

  remove(id: number): Promise<DeleteResult> {
    return this.songRepo.delete({ id });
  }
}
