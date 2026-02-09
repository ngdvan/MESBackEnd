import { ApiProperty } from '@nestjs/swagger';

export class GoodsCategoryResponseDto {
  @ApiProperty({ description: 'ID' })
  id: string;

  @ApiProperty({ description: 'Tên danh mục' })
  name: string;

  @ApiProperty({ description: 'ID danh mục cha', nullable: true })
  parentId: string;

  @ApiProperty({ description: 'Tên danh mục cha', nullable: true })
  parentName: string;

  @ApiProperty({ description: 'Cấp độ danh mục' })
  grade: number;

  @ApiProperty({ description: 'Trạng thái kích hoạt' })
  enable: number;

  @ApiProperty({ description: 'Thứ tự sắp xếp' })
  sort: number;

  @ApiProperty({ description: 'ID nhà cung cấp', nullable: true })
  providerId: string;

  @ApiProperty({ description: 'ID nhà cung cấp xử lý', nullable: true })
  processProviderId: string;

  @ApiProperty({ description: 'Ngày tạo' })
  gmtCreate: string;

  @ApiProperty({ description: 'Ngày cập nhật', nullable: true })
  gmtModified: string;

  @ApiProperty({ description: 'Ngày xóa', nullable: true })
  gmtDeleted: string;

  @ApiProperty({ description: 'Đã xóa' })
  isDeleted: number;

  @ApiProperty({ description: 'Danh sách danh mục con', type: [GoodsCategoryResponseDto] })
  sonGoodsCategoryList: GoodsCategoryResponseDto[];
}
