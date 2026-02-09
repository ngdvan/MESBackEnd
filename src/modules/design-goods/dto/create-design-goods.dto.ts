import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsNumber, IsArray, IsObject, ValidateNested, IsDateString } from 'class-validator';
import { Type } from 'class-transformer';
import { DesignGoodsAttributeDto } from './design-goods-attribute.dto';
import { DesignGoodsRoleUserDto } from './design-goods-role-user.dto';
import { DesignGoodsTagDto } from './design-goods-tag.dto';

export class CreateDesignGoodsDto {
  @ApiProperty({ description: 'Mã sản phẩm' })
  @IsString()
  code: string;

  @ApiProperty({ description: 'Tên sản phẩm', required: false })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ description: 'Mã sản phẩm khách hàng', required: false })
  @IsOptional()
  @IsString()
  customerDesignGoodsCode?: string;

  @ApiProperty({ description: 'ID khách hàng', required: false })
  @IsOptional()
  @IsString()
  customerId?: string;

  @ApiProperty({ description: 'Tên khách hàng', required: false })
  @IsOptional()
  @IsString()
  customerName?: string;

  @ApiProperty({ description: 'ID nhà cung cấp', required: false })
  @IsOptional()
  @IsString()
  providerId?: string;

  @ApiProperty({ description: 'ID trạng thái', required: false })
  @IsOptional()
  @IsString()
  statusId?: string;

  @ApiProperty({ description: 'Tên trạng thái', required: false })
  @IsOptional()
  @IsString()
  statusName?: string;

  @ApiProperty({ description: 'ID danh mục sản phẩm', required: false })
  @IsOptional()
  @IsString()
  goodsCategoryId?: string;

  @ApiProperty({ description: 'Tên danh mục sản phẩm', required: false })
  @IsOptional()
  @IsString()
  goodsCategoryName?: string;

  @ApiProperty({ description: 'ID mùa', required: false })
  @IsOptional()
  @IsString()
  seasonAttributeId?: string;

  @ApiProperty({ description: 'Tên mùa', required: false })
  @IsOptional()
  @IsString()
  seasonAttributeName?: string;

  @ApiProperty({ description: 'ID năm', required: false })
  @IsOptional()
  @IsString()
  yearAttributeId?: string;

  @ApiProperty({ description: 'Tên năm', required: false })
  @IsOptional()
  @IsString()
  yearAttributeName?: string;

  @ApiProperty({ description: 'ID đợt', required: false })
  @IsOptional()
  @IsString()
  waveAttributeId?: string;

  @ApiProperty({ description: 'Tên đợt', required: false })
  @IsOptional()
  @IsString()
  waveAttributeName?: string;

  @ApiProperty({ description: 'Ngày lên mẫu mới', required: false })
  @IsOptional()
  @IsString()
  upNewDate?: string;

  @ApiProperty({ description: 'ID ngày lên mẫu mới', required: false })
  @IsOptional()
  @IsString()
  upNewDateId?: string;

  @ApiProperty({ description: 'ID phương pháp giặt', required: false })
  @IsOptional()
  @IsString()
  garmentWashingMethodId?: string;

  @ApiProperty({ description: 'Tên phương pháp giặt', required: false })
  @IsOptional()
  @IsString()
  garmentWashingMethodName?: string;

  @ApiProperty({ description: 'Thời gian thiết kế', required: false })
  @IsOptional()
  @IsDateString()
  designTime?: string;

  @ApiProperty({ description: 'Hạn thiết kế', required: false })
  @IsOptional()
  @IsDateString()
  designOverTime?: string;

  @ApiProperty({ description: 'Hạn làm mẫu', required: false })
  @IsOptional()
  @IsDateString()
  patternOverTime?: string;

  @ApiProperty({ description: 'Thời gian giao hàng', required: false })
  @IsOptional()
  @IsDateString()
  deliverTime?: string;

  @ApiProperty({ description: 'Phiên bản thiết kế', required: false })
  @IsOptional()
  @IsString()
  designVersions?: string;

  @ApiProperty({ description: 'Tên phiên bản thiết kế', required: false })
  @IsOptional()
  @IsString()
  designVersionsName?: string;

  @ApiProperty({ description: 'Loại thiết kế', required: false })
  @IsOptional()
  @IsString()
  designType?: string;

  @ApiProperty({ description: 'Danh sách ID kích thước', required: false })
  @IsOptional()
  @IsString()
  sizeIds?: string;

  @ApiProperty({ description: 'Danh sách ID màu sắc', required: false })
  @IsOptional()
  @IsString()
  colourIds?: string;

  @ApiProperty({ description: 'Trạng thái copy bản nháp', required: false })
  @IsOptional()
  @IsNumber()
  copyDraftStatus?: number;

  @ApiProperty({ description: 'Hình ảnh', required: false })
  @IsOptional()
  @IsString()
  imgs?: string;

  @ApiProperty({ description: 'Hình ảnh thông tin size', required: false })
  @IsOptional()
  @IsString()
  designSizeInformationImgs?: string;

  @ApiProperty({ description: 'Thông tin vật liệu', required: false })
  @IsOptional()
  @IsString()
  materialInfo?: string;

  @ApiProperty({ description: 'Loại danh sách vật liệu', required: false })
  @IsOptional()
  @IsNumber()
  materialListType?: number;

  @ApiProperty({ description: 'Ghi chú', required: false })
  @IsOptional()
  @IsString()
  remark?: string;

  @ApiProperty({ description: 'Tổng tiền', required: false })
  @IsOptional()
  @IsNumber()
  totalMoney?: number;

  @ApiProperty({ description: 'Số lượng', required: false })
  @IsOptional()
  @IsNumber()
  count?: number;

  @ApiProperty({ description: 'ID người tạo', required: false })
  @IsOptional()
  @IsString()
  createUserId?: string;

  @ApiProperty({ description: 'Tên người tạo', required: false })
  @IsOptional()
  @IsString()
  createUserName?: string;

  @ApiProperty({ description: 'Dữ liệu động/mở rộng', type: Object, required: false })
  @IsOptional()
  @IsObject()
  dynamicData?: Record<string, any>;

  @ApiProperty({ description: 'Danh sách thuộc tính', type: [DesignGoodsAttributeDto], required: false })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DesignGoodsAttributeDto)
  attributes?: DesignGoodsAttributeDto[];

  @ApiProperty({ description: 'Danh sách người dùng theo vai trò', type: [DesignGoodsRoleUserDto], required: false })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DesignGoodsRoleUserDto)
  roleUsers?: DesignGoodsRoleUserDto[];

  @ApiProperty({ description: 'Danh sách tag', type: [DesignGoodsTagDto], required: false })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DesignGoodsTagDto)
  tags?: DesignGoodsTagDto[];
}
