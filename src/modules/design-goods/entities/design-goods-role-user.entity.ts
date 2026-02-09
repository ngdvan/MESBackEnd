import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { BaseEntity } from '../../../common/entities/base.entity';
import { DesignGoods } from './design-goods.entity';

export enum RoleType {
  DESIGNER = 1,
  SAMPLE_DESIGNER = 2,
  SAMPLE_MAKER = 3,
  DOCUMENT_MAKER = 4,
  ORDER_MAKER = 5,
  CRAFT_MAKER = 6,
}

@Entity('design_goods_role_user')
export class DesignGoodsRoleUser extends BaseEntity {
  @ApiProperty({ description: 'ID sản phẩm thiết kế' })
  @Column({ name: 'design_goods_id' })
  designGoodsId: string;

  @ApiProperty({ description: 'ID người dùng' })
  @Column({ name: 'user_id' })
  userId: string;

  @ApiProperty({ description: 'Tên người dùng' })
  @Column({ name: 'user_name', length: 255 })
  userName: string;

  @ApiProperty({ description: 'Loại vai trò', enum: RoleType })
  @Column({ name: 'role_type' })
  roleType: RoleType;

  @ManyToOne(() => DesignGoods, designGoods => designGoods.roleUsers, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'design_goods_id' })
  designGoods: DesignGoods;
}
