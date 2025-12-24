import { IsArray, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreatePlaylistDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsArray()
  @IsNotEmpty()
  @IsNumber({}, { each: true })
  songs: number[];

  @IsNumber()
  @IsNotEmpty()
  user;
}
