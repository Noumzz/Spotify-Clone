import { InjectRepository } from '@nestjs/typeorm';
import { Controller } from '@nestjs/common';
import { Artist } from './artist.entity';
import { Repository } from 'typeorm';

@Controller('artists')
export class ArtistsController {}
