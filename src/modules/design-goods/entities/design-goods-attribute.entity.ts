import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { BaseEntity } from '../../../common/entities/base.entity';
import { DesignGoods } from './design-goods.entity';

@Entity('design_goods_attribute')
export class DesignGoodsAttribute extends BaseEntity {
  @ApiProperty({ description: 'ID sản phẩm thiết kế' })
  @Column({ name: 'design_goods_id' })
  designGoodsId: string;

  @ApiProperty({ description: 'ID màu' })
  @Column({ name: 'color_id', nullable: true })
  colorId: string;

  @ApiProperty({ description: 'Tên màu' })
  @Column({ name: 'color', length: 100, nullable: true })
  color: string;

  @ApiProperty({ description: 'Số màu' })
  @Column({ name: 'color_number', length: 100, nullable: true })
  colorNumber: string;

  @ApiProperty({ description: 'Loại màu' })
  @Column({ name: 'color_type', default: 0 })
  colorType: number;

  @ApiProperty({ description: 'ID size' })
  @Column({ name: 'size_id', nullable: true })
  sizeId: string;

  @ApiProperty({ description: 'Tên size' })
  @Column({ name: 'size', length: 100, nullable: true })
  size: string;

  @ApiProperty({ description: 'Loại size' })
  @Column({ name: 'size_type', default: 0 })
  sizeType: number;

  @ApiProperty({ description: 'Thuộc tính động (JSON)', type: Object })
  @Column({ type: 'json', nullable: true, name: 'custom_attributes' })
  customAttributes: Record<string, any>;

  @ManyToOne(() => DesignGoods, designGoods => designGoods.attributes, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'design_goods_id' })
  designGoods: DesignGoods;
}
