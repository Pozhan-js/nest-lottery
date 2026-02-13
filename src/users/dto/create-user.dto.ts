import { IsString, IsOptional, IsArray, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @MinLength(2, { message: '用户名至少 2 个字符' })
  username: string;

  @IsString()
  @MinLength(6, { message: '密码至少 6 个字符' })
  password: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  roleIds?: string[];
}
