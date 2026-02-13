import { IsString, IsOptional } from 'class-validator';

export class CreateParticipantDto {
  @IsString()
  name: string;

  @IsString()
  phone: string;

  @IsOptional()
  @IsString()
  department?: string;

  @IsOptional()
  @IsString()
  userId?: string;
}
