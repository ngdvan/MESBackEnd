import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DesignGoodsController } from './design-goods.controller';
import { DesignGoodsService } from './design-goods.service';
import { DesignGoods } from './entities/design-goods.entity';
import { DesignGoodsAttribute } from './entities/design-goods-attribute.entity';
import { DesignGoodsRoleUser } from './entities/design-goods-role-user.entity';
import { DesignGoodsTag } from './entities/design-goods-tag.entity';
import { GoodsCategory } from '../goods-category/entities/goods-category.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      DesignGoods,
      DesignGoodsAttribute,
      DesignGoodsRoleUser,
      DesignGoodsTag,
      GoodsCategory,
    ]),
  ],
  controllers: [DesignGoodsController],
  providers: [DesignGoodsService],
  exports: [DesignGoodsService],
})
export class DesignGoodsModule {}
