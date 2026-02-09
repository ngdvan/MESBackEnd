import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsNumber, IsObject } from 'class-validator';

export class DesignGoodsAttributeDto {
  @ApiProperty({ description: 'ID', required: false })
  @IsOptional()
  @IsString()
  id?: string;

  @ApiProperty({ description: 'ID màu', required: false })
  @IsOptional()
  @IsString()
  colorId?: string;

  @ApiProperty({ description: 'Tên màu', required: false })
  @IsOptional()
  @IsString()
  color?: string;

  @ApiProperty({ description: 'Số màu', required: false })
  @IsOptional()
  @IsString()
  colorNumber?: string;

  @ApiProperty({ description: 'Loại màu', required: false })
  @IsOptional()
  @IsNumber()
  colorType?: number;

  @ApiProperty({ description: 'ID size', required: false })
  @IsOptional()
  @IsString()
  sizeId?: string;

  @ApiProperty({ description: 'Tên size', required: false })
  @IsOptional()
  @IsString()
  size?: string;

  @ApiProperty({ description: 'Loại size', required: false })
  @IsOptional()
  @IsNumber()
  sizeType?: number;

  @ApiProperty({ description: 'Thuộc tính tùy chỉnh', type: Object, required: false })
  @IsOptional()
  @IsObject()
  customAttributes?: Record<string, any>;
}
