import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Song } from 'src/songs/dto/song.entity';
import { User } from 'src/users/user.entity';
import { Repository } from 'typeorm';
import { Playlist } from './playlist.entity';
import { CreatePlaylistDto } from './dto/create-playlist.dto';

@Injectable()
export class PlaylistsService {
  constructor(
    @InjectRepository(Song)
    private songRepo: Repository<Song>,

    @InjectRepository(User)
    private userRepo: Repository<User>,

    @InjectRepository(Playlist)
    private playlistRepo: Repository<Playlist>,
  ) {}

  async create(playListDto: CreatePlaylistDto): Promise<Playlist> {
    const playlist = new Playlist();

    playlist.name = playListDto.name;

    //find songs with the ids
    const songs = await this.songRepo.findByIds(playListDto.songs);
    playlist.songs = songs;

    const user = await this.userRepo.findOneBy({ id: playListDto.user });
    if (!user) {
      throw new NotFoundException();
    }
    playlist.user = user.id;

    return this.playlistRepo.save(playlist);
  }
}
