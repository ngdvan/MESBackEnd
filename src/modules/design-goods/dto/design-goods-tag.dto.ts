import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class DesignGoodsTagDto {
  @ApiProperty({ description: 'ID', required: false })
  @IsOptional()
  @IsString()
  id?: string;

  @ApiProperty({ description: 'ID tag' })
  @IsString()
  tagId: string;

  @ApiProperty({ description: 'Tên tag' })
  @IsString()
  tagName: string;
}
