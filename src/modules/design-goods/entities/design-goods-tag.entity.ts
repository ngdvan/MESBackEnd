import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { BaseEntity } from '../../../common/entities/base.entity';
import { DesignGoods } from './design-goods.entity';

@Entity('design_goods_tag')
export class DesignGoodsTag extends BaseEntity {
  @ApiProperty({ description: 'ID sản phẩm thiết kế' })
  @Column({ name: 'design_goods_id' })
  designGoodsId: string;

  @ApiProperty({ description: 'ID tag' })
  @Column({ name: 'tag_id' })
  tagId: string;

  @ApiProperty({ description: 'Tên tag' })
  @Column({ name: 'tag_name', length: 100 })
  tagName: string;

  @ManyToOne(() => DesignGoods, designGoods => designGoods.tags, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'design_goods_id' })
  designGoods: DesignGoods;
}
