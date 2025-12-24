import {
  IsArray,
  IsDate,
  IsDateString,
  IsMilitaryTime,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class EditSongDto {
  @IsOptional()
  @IsString()
  readonly title?: string;

  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  readonly artists?;

  @IsOptional()
  @IsDateString()
  readonly releaseDate?: Date;

  @IsOptional()
  @IsMilitaryTime()
  readonly duration?: string;

  @IsString()
  @IsOptional()
  readonly lyrics?: string;
}
