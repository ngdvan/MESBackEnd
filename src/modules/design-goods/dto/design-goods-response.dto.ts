import { ApiProperty } from '@nestjs/swagger';
import { DesignGoodsAttributeDto } from './design-goods-attribute.dto';
import { DesignGoodsRoleUserDto } from './design-goods-role-user.dto';
import { DesignGoodsTagDto } from './design-goods-tag.dto';

export class DesignGoodsResponseDto {
  @ApiProperty({ description: 'ID' })
  id: string;

  @ApiProperty({ description: 'Mã sản phẩm' })
  code: string;

  @ApiProperty({ description: 'Tên sản phẩm' })
  name: string;

  @ApiProperty({ description: 'Mã sản phẩm khách hàng' })
  customerDesignGoodsCode: string;

  @ApiProperty({ description: 'ID khách hàng' })
  customerId: string;

  @ApiProperty({ description: 'Tên khách hàng' })
  customerName: string;

  @ApiProperty({ description: 'ID nhà cung cấp' })
  providerId: string;

  @ApiProperty({ description: 'ID trạng thái' })
  statusId: string;

  @ApiProperty({ description: 'Tên trạng thái' })
  statusName: string;

  @ApiProperty({ description: 'Thời gian thay đổi trạng thái' })
  statusChangeTime: Date;

  @ApiProperty({ description: 'ID danh mục sản phẩm' })
  goodsCategoryId: string;

  @ApiProperty({ description: 'Tên danh mục sản phẩm' })
  goodsCategoryName: string;

  @ApiProperty({ description: 'ID mùa' })
  seasonAttributeId: string;

  @ApiProperty({ description: 'Tên mùa' })
  seasonAttributeName: string;

  @ApiProperty({ description: 'ID năm' })
  yearAttributeId: string;

  @ApiProperty({ description: 'Tên năm' })
  yearAttributeName: string;

  @ApiProperty({ description: 'ID đợt' })
  waveAttributeId: string;

  @ApiProperty({ description: 'Tên đợt' })
  waveAttributeName: string;

  @ApiProperty({ description: 'Ngày lên mẫu mới' })
  upNewDate: string;

  @ApiProperty({ description: 'ID ngày lên mẫu mới' })
  upNewDateId: string;

  @ApiProperty({ description: 'ID phương pháp giặt' })
  garmentWashingMethodId: string;

  @ApiProperty({ description: 'Tên phương pháp giặt' })
  garmentWashingMethodName: string;

  @ApiProperty({ description: 'Thời gian thiết kế' })
  designTime: Date;

  @ApiProperty({ description: 'Hạn thiết kế' })
  designOverTime: Date;

  @ApiProperty({ description: 'Hạn làm mẫu' })
  patternOverTime: Date;

  @ApiProperty({ description: 'Thời gian giao hàng' })
  deliverTime: Date;

  @ApiProperty({ description: 'Thời gian xuất bản' })
  publishTime: Date;

  @ApiProperty({ description: 'Đã xuất bản' })
  isPublish: number;

  @ApiProperty({ description: 'Phiên bản thiết kế' })
  designVersions: string;

  @ApiProperty({ description: 'Tên phiên bản thiết kế' })
  designVersionsName: string;

  @ApiProperty({ description: 'Loại thiết kế' })
  designType: string;

  @ApiProperty({ description: 'Trạng thái copy bản nháp' })
  copyDraftStatus: number;

  @ApiProperty({ description: 'Hình ảnh' })
  imgs: string;

  @ApiProperty({ description: 'Hình ảnh thông tin size' })
  designSizeInformationImgs: string;

  @ApiProperty({ description: 'Thông tin vật liệu' })
  materialInfo: string;

  @ApiProperty({ description: 'Loại danh sách vật liệu' })
  materialListType: number;

  @ApiProperty({ description: 'Ghi chú' })
  remark: string;

  @ApiProperty({ description: 'Tổng tiền' })
  totalMoney: number;

  @ApiProperty({ description: 'Số lượng' })
  count: number;

  @ApiProperty({ description: 'ID người tạo' })
  createUserId: string;

  @ApiProperty({ description: 'Tên người tạo' })
  createUserName: string;

  @ApiProperty({ description: 'ID người vận hành' })
  operatorUserId: string;

  @ApiProperty({ description: 'IDs màu sắc' })
  colourIds: string;

  @ApiProperty({ description: 'Tên màu sắc' })
  colourNames: string;

  @ApiProperty({ description: 'Số màu sắc' })
  colourNumbers: string;

  @ApiProperty({ description: 'Tên và số màu sắc' })
  colourNamesAndNumbers: string;

  @ApiProperty({ description: 'IDs size' })
  sizeIds: string;

  @ApiProperty({ description: 'Tên size' })
  sizeNames: string;

  @ApiProperty({ description: 'Dữ liệu động/mở rộng', type: Object })
  dynamicData: Record<string, any>;

  @ApiProperty({ description: 'Ngày tạo' })
  gmtCreate: Date;

  @ApiProperty({ description: 'Ngày cập nhật' })
  gmtModified: Date;

  @ApiProperty({ description: 'Đã xóa' })
  isDeleted: number;

  @ApiProperty({ description: 'Danh sách thuộc tính', type: [DesignGoodsAttributeDto] })
  designGoodsAttributeRequestDTOList: DesignGoodsAttributeDto[];

  @ApiProperty({ description: 'Danh sách người dùng theo vai trò', type: [DesignGoodsRoleUserDto] })
  designGoodsRoleUserList: DesignGoodsRoleUserDto[];

  @ApiProperty({ description: 'Danh sách tag', type: [DesignGoodsTagDto] })
  designGoodsTagMappingResponseDTOS: DesignGoodsTagDto[];

  @ApiProperty({ description: 'Người làm tài liệu', type: () => DesignGoodsRoleUserDto, nullable: true })
  documentMaker: DesignGoodsRoleUserDto | null;

  @ApiProperty({ description: 'Designer', nullable: true })
  designer: string | null;

  @ApiProperty({ description: 'Sample designer', nullable: true })
  sampleDesigner: string | null;

  @ApiProperty({ description: 'Sample maker', nullable: true })
  sampleMaker: string | null;

  @ApiProperty({ description: 'Order maker', nullable: true })
  orderMaker: string | null;

  @ApiProperty({ description: 'Craft maker', nullable: true })
  craftMaker: string | null;

  @ApiProperty({ description: 'IDs màu sắc trùng lặp' })
  duplicateColourIds: string;

  @ApiProperty({ description: 'Tên màu sắc trùng lặp' })
  duplicateColourNames: string;

  @ApiProperty({ description: 'Số màu sắc trùng lặp' })
  duplicateColourNumbers: string;

  @ApiProperty({ description: 'Tên và số màu sắc trùng lặp' })
  duplicateColourNamesAndNumbers: string;

  @ApiProperty({ description: 'IDs size trùng lặp' })
  duplicateSizeIds: string;

  @ApiProperty({ description: 'Tên size trùng lặp' })
  duplicateSizeNames: string;
}
