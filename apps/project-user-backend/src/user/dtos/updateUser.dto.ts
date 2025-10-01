import { Transform } from 'class-transformer';
import { IsOptional, IsString } from 'class-validator';

export class UpdateUserDto {
  //@IsOptional()
  @IsString()
  @Transform(({ value }) => value.toLowerCase())
  readonly username: string;

  //@IsOptional()
  @IsString()
  @Transform(({ value }) => value.toLowerCase())
  readonly email: string;

  //@IsOptional()
  @IsString()
  readonly password: string;

  //@IsOptional()
  @IsString()
  readonly bio: string;
}
