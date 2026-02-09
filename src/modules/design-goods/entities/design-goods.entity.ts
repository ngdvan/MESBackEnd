import { Entity, Column, OneToMany, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { BaseEntity } from '../../../common/entities/base.entity';
import { DesignGoodsAttribute } from './design-goods-attribute.entity';
import { DesignGoodsRoleUser } from './design-goods-role-user.entity';
import { DesignGoodsTag } from './design-goods-tag.entity';
import { GoodsCategory } from '../../goods-category/entities/goods-category.entity';

@Entity('design_goods')
export class DesignGoods extends BaseEntity {
  @ApiProperty({ description: 'Mã sản phẩm' })
  @Column({ length: 100, unique: true })
  code: string;

  @ApiProperty({ description: 'Tên sản phẩm' })
  @Column({ length: 255, nullable: true })
  name: string;

  @ApiProperty({ description: 'Mã sản phẩm khách hàng' })
  @Column({ name: 'customer_design_goods_code', length: 100, nullable: true })
  customerDesignGoodsCode: string;

  @ApiProperty({ description: 'ID khách hàng' })
  @Column({ name: 'customer_id', nullable: true })
  customerId: string;

  @ApiProperty({ description: 'Tên khách hàng' })
  @Column({ name: 'customer_name', length: 255, nullable: true })
  customerName: string;

  @ApiProperty({ description: 'ID nhà cung cấp' })
  @Column({ name: 'provider_id', nullable: true })
  providerId: string;

  @ApiProperty({ description: 'ID trạng thái' })
  @Column({ name: 'status_id', nullable: true })
  statusId: string;

  @ApiProperty({ description: 'Tên trạng thái' })
  @Column({ name: 'status_name', length: 100, nullable: true })
  statusName: string;

  @ApiProperty({ description: 'Thời gian thay đổi trạng thái' })
  @Column({ name: 'status_change_time', nullable: true })
  statusChangeTime: Date;

  @ApiProperty({ description: 'ID danh mục sản phẩm' })
  @Column({ name: 'goods_category_id', nullable: true })
  goodsCategoryId: string;

  @ApiProperty({ description: 'Tên danh mục sản phẩm' })
  @Column({ name: 'goods_category_name', length: 255, nullable: true })
  goodsCategoryName: string;

  @ApiProperty({ description: 'ID mùa' })
  @Column({ name: 'season_attribute_id', nullable: true })
  seasonAttributeId: string;

  @ApiProperty({ description: 'Tên mùa' })
  @Column({ name: 'season_attribute_name', length: 100, nullable: true })
  seasonAttributeName: string;

  @ApiProperty({ description: 'ID năm' })
  @Column({ name: 'year_attribute_id', nullable: true })
  yearAttributeId: string;

  @ApiProperty({ description: 'Tên năm' })
  @Column({ name: 'year_attribute_name', length: 100, nullable: true })
  yearAttributeName: string;

  @ApiProperty({ description: 'ID đợt' })
  @Column({ name: 'wave_attribute_id', nullable: true })
  waveAttributeId: string;

  @ApiProperty({ description: 'Tên đợt' })
  @Column({ name: 'wave_attribute_name', length: 100, nullable: true })
  waveAttributeName: string;

  @ApiProperty({ description: 'Ngày lên mẫu mới' })
  @Column({ name: 'up_new_date', length: 50, nullable: true })
  upNewDate: string;

  @ApiProperty({ description: 'ID ngày lên mẫu mới' })
  @Column({ name: 'up_new_date_id', nullable: true })
  upNewDateId: string;

  @ApiProperty({ description: 'Phương pháp giặt' })
  @Column({ name: 'garment_washing_method_id', nullable: true })
  garmentWashingMethodId: string;

  @ApiProperty({ description: 'Tên phương pháp giặt' })
  @Column({ name: 'garment_washing_method_name', length: 255, nullable: true })
  garmentWashingMethodName: string;

  @ApiProperty({ description: 'Thời gian thiết kế' })
  @Column({ name: 'design_time', nullable: true })
  designTime: Date;

  @ApiProperty({ description: 'Hạn thiết kế' })
  @Column({ name: 'design_over_time', nullable: true })
  designOverTime: Date;

  @ApiProperty({ description: 'Hạn làm mẫu' })
  @Column({ name: 'pattern_over_time', nullable: true })
  patternOverTime: Date;

  @ApiProperty({ description: 'Thời gian giao hàng' })
  @Column({ name: 'deliver_time', nullable: true })
  deliverTime: Date;

  @ApiProperty({ description: 'Thời gian xuất bản' })
  @Column({ name: 'publish_time', nullable: true })
  publishTime: Date;

  @ApiProperty({ description: 'Đã xuất bản' })
  @Column({ name: 'is_publish', nullable: true })
  isPublish: number;

  @ApiProperty({ description: 'Phiên bản thiết kế' })
  @Column({ name: 'design_versions', length: 50, nullable: true })
  designVersions: string;

  @ApiProperty({ description: 'Tên phiên bản thiết kế' })
  @Column({ name: 'design_versions_name', length: 100, nullable: true })
  designVersionsName: string;

  @ApiProperty({ description: 'Loại thiết kế' })
  @Column({ name: 'design_type', length: 50, nullable: true })
  designType: string;

  @ApiProperty({ description: 'Trạng thái copy bản nháp' })
  @Column({ name: 'copy_draft_status', default: 0 })
  copyDraftStatus: number;

  @ApiProperty({ description: 'Hình ảnh' })
  @Column({ type: 'text', nullable: true })
  imgs: string;

  @ApiProperty({ description: 'Hình ảnh thông tin size' })
  @Column({ name: 'design_size_information_imgs', type: 'text', nullable: true })
  designSizeInformationImgs: string;

  @ApiProperty({ description: 'Thông tin vật liệu' })
  @Column({ name: 'material_info', type: 'text', nullable: true })
  materialInfo: string;

  @ApiProperty({ description: 'Loại danh sách vật liệu' })
  @Column({ name: 'material_list_type', default: 0 })
  materialListType: number;

  @ApiProperty({ description: 'Ghi chú' })
  @Column({ type: 'text', nullable: true })
  remark: string;

  @ApiProperty({ description: 'Tổng tiền' })
  @Column({ name: 'total_money', type: 'decimal', precision: 18, scale: 2, nullable: true })
  totalMoney: number;

  @ApiProperty({ description: 'Số lượng' })
  @Column({ nullable: true })
  count: number;

  @ApiProperty({ description: 'ID người tạo' })
  @Column({ name: 'create_user_id', nullable: true })
  createUserId: string;

  @ApiProperty({ description: 'Tên người tạo' })
  @Column({ name: 'create_user_name', length: 255, nullable: true })
  createUserName: string;

  @ApiProperty({ description: 'ID người vận hành' })
  @Column({ name: 'operator_user_id', nullable: true })
  operatorUserId: string;

  @ApiProperty({ description: 'IDs màu sắc' })
  @Column({ name: 'colour_ids', type: 'text', nullable: true })
  colourIds: string;

  @ApiProperty({ description: 'Tên màu sắc' })
  @Column({ name: 'colour_names', type: 'text', nullable: true })
  colourNames: string;

  @ApiProperty({ description: 'Số màu sắc' })
  @Column({ name: 'colour_numbers', type: 'text', nullable: true })
  colourNumbers: string;

  @ApiProperty({ description: 'Tên và số màu sắc' })
  @Column({ name: 'colour_names_and_numbers', type: 'text', nullable: true })
  colourNamesAndNumbers: string;

  @ApiProperty({ description: 'IDs màu sắc trùng lặp' })
  @Column({ name: 'duplicate_colour_ids', type: 'text', nullable: true })
  duplicateColourIds: string;

  @ApiProperty({ description: 'Tên màu sắc trùng lặp' })
  @Column({ name: 'duplicate_colour_names', type: 'text', nullable: true })
  duplicateColourNames: string;

  @ApiProperty({ description: 'Số màu sắc trùng lặp' })
  @Column({ name: 'duplicate_colour_numbers', type: 'text', nullable: true })
  duplicateColourNumbers: string;

  @ApiProperty({ description: 'Tên và số màu sắc trùng lặp' })
  @Column({ name: 'duplicate_colour_names_and_numbers', type: 'text', nullable: true })
  duplicateColourNamesAndNumbers: string;

  @ApiProperty({ description: 'IDs size' })
  @Column({ name: 'size_ids', type: 'text', nullable: true })
  sizeIds: string;

  @ApiProperty({ description: 'Tên size' })
  @Column({ name: 'size_names', type: 'text', nullable: true })
  sizeNames: string;

  @ApiProperty({ description: 'IDs size trùng lặp' })
  @Column({ name: 'duplicate_size_ids', type: 'text', nullable: true })
  duplicateSizeIds: string;

  @ApiProperty({ description: 'Tên size trùng lặp' })
  @Column({ name: 'duplicate_size_names', type: 'text', nullable: true })
  duplicateSizeNames: string;

  @ApiProperty({ description: 'Dữ liệu động/mở rộng (JSON)', type: Object })
  @Column({ type: 'json', nullable: true, name: 'dynamic_data' })
  dynamicData: Record<string, any>;

  @OneToMany(() => DesignGoodsAttribute, attribute => attribute.designGoods, { cascade: true })
  attributes: DesignGoodsAttribute[];

  @OneToMany(() => DesignGoodsRoleUser, roleUser => roleUser.designGoods, { cascade: true })
  roleUsers: DesignGoodsRoleUser[];

  @OneToMany(() => DesignGoodsTag, tag => tag.designGoods, { cascade: true })
  tags: DesignGoodsTag[];

  @ManyToOne(() => GoodsCategory, category => category.designGoods, { nullable: true })
  @JoinColumn({ name: 'goods_category_id' })
  category: GoodsCategory;
}
