import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsNumber } from 'class-validator';

export class CreateGoodsCategoryDto {
  @ApiProperty({ description: 'Tên danh mục' })
  @IsString()
  name: string;

  @ApiProperty({ description: 'ID danh mục cha', required: false })
  @IsOptional()
  @IsString()
  parentId?: string;

  @ApiProperty({ description: 'Tên danh mục cha', required: false })
  @IsOptional()
  @IsString()
  parentName?: string;

  @ApiProperty({ description: 'Cấp độ danh mục', required: false, default: 1 })
  @IsOptional()
  @IsNumber()
  grade?: number;

  @ApiProperty({ description: 'Trạng thái kích hoạt', required: false, default: 1 })
  @IsOptional()
  @IsNumber()
  enable?: number;

  @ApiProperty({ description: 'Thứ tự sắp xếp', required: false, default: 0 })
  @IsOptional()
  @IsNumber()
  sort?: number;

  @ApiProperty({ description: 'ID nhà cung cấp', required: false })
  @IsOptional()
  @IsString()
  providerId?: string;

  @ApiProperty({ description: 'ID nhà cung cấp xử lý', required: false })
  @IsOptional()
  @IsString()
  processProviderId?: string;
}
