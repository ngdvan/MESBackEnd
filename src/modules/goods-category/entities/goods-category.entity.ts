import { Entity, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { BaseEntity } from '../../../common/entities/base.entity';
import { DesignGoods } from '../../design-goods/entities/design-goods.entity';

@Entity('goods_category')
export class GoodsCategory extends BaseEntity {
  @ApiProperty({ description: 'Tên danh mục' })
  @Column({ length: 255 })
  name: string;

  @ApiProperty({ description: 'ID danh mục cha', nullable: true })
  @Column({ name: 'parent_id', nullable: true })
  parentId: string;

  @ApiProperty({ description: 'Tên danh mục cha', nullable: true })
  @Column({ name: 'parent_name', length: 255, nullable: true })
  parentName: string;

  @ApiProperty({ description: 'Cấp độ danh mục (1, 2, 3...)' })
  @Column({ name: 'grade', default: 1 })
  grade: number;

  @ApiProperty({ description: 'Trạng thái kích hoạt (0: Tắt, 1: Bật)' })
  @Column({ name: 'enable', default: 1 })
  enable: number;

  @ApiProperty({ description: 'Thứ tự sắp xếp' })
  @Column({ name: 'sort', default: 0 })
  sort: number;

  @ApiProperty({ description: 'ID nhà cung cấp', nullable: true })
  @Column({ name: 'provider_id', nullable: true })
  providerId: string;

  @ApiProperty({ description: 'ID nhà cung cấp xử lý', nullable: true })
  @Column({ name: 'process_provider_id', nullable: true })
  processProviderId: string;

  // Self-referencing relationship - Parent
  @ManyToOne(() => GoodsCategory, category => category.children, { nullable: true })
  @JoinColumn({ name: 'parent_id' })
  parent: GoodsCategory;

  // Self-referencing relationship - Children
  @OneToMany(() => GoodsCategory, category => category.parent)
  children: GoodsCategory[];

  // Relationship with DesignGoods
  @OneToMany(() => DesignGoods, designGoods => designGoods.category)
  designGoods: DesignGoods[];
}
