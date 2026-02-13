import { IsOptional, IsString, MinLength } from 'class-validator';

export class UpdateRoleDto {
  @IsOptional()
  @IsString()
  @MinLength(2, { message: '角色编码至少 2 个字符' })
  code?: string;

  @IsOptional()
  @IsString()
  @MinLength(2, { message: '角色名称至少 2 个字符' })
  name?: string;
}
