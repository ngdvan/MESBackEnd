import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEnum, IsOptional } from 'class-validator';
import { RoleType } from '../entities/design-goods-role-user.entity';

export class DesignGoodsRoleUserDto {
  @ApiProperty({ description: 'ID', required: false })
  @IsOptional()
  @IsString()
  id?: string;

  @ApiProperty({ description: 'ID người dùng' })
  @IsString()
  userId: string;

  @ApiProperty({ description: 'Tên người dùng' })
  @IsString()
  userName: string;

  @ApiProperty({ description: 'Loại vai trò', enum: RoleType })
  @IsEnum(RoleType)
  roleType: RoleType;
}
