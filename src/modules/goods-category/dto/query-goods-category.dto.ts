import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';

export class QueryGoodsCategoryDto {
  @ApiProperty({ description: 'Tên danh mục', required: false })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ description: 'ID danh mục cha', required: false })
  @IsOptional()
  @IsString()
  parentId?: string;

  @ApiProperty({ description: 'Cấp độ', required: false })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  grade?: number;

  @ApiProperty({ description: 'Trạng thái kích hoạt', required: false })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  enable?: number;

  @ApiProperty({ description: 'ID nhà cung cấp', required: false })
  @IsOptional()
  @IsString()
  providerId?: string;

  @ApiProperty({ description: 'Trang hiện tại', required: false, default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  page?: number;

  @ApiProperty({ description: 'Số lượng mỗi trang', required: false, default: 20 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  pageSize?: number;
}
