import { CreateDateColumn, UpdateDateColumn, DeleteDateColumn, Column, PrimaryColumn, BeforeInsert } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

export abstract class BaseEntity {
  @ApiProperty({ description: 'ID' })
  @PrimaryColumn({ type: 'varchar', length: 50 })
  id: string;

  @BeforeInsert()
  generateId() {
    if (!this.id) {
      this.id = this.generateCustomId();
    }
  }

  private generateCustomId(): string {
    const timestamp = Date.now().toString(16);
    const random = Math.random().toString(16).substring(2, 10);
    return (timestamp + random).substring(0, 20);
  }

  @ApiProperty({ description: 'Ngày tạo' })
  @CreateDateColumn({ name: 'gmt_create' })
  gmtCreate: Date;

  @ApiProperty({ description: 'Ngày cập nhật' })
  @UpdateDateColumn({ name: 'gmt_modified', nullable: true })
  gmtModified: Date;

  @ApiProperty({ description: 'Ngày xóa' })
  @DeleteDateColumn({ name: 'gmt_deleted', nullable: true })
  gmtDeleted: Date;

  @ApiProperty({ description: 'Đã xóa' })
  @Column({ name: 'is_deleted', default: 0 })
  isDeleted: number;
}
