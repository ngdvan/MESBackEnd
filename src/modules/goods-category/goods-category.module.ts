import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GoodsCategoryController } from './goods-category.controller';
import { GoodsCategoryService } from './goods-category.service';
import { GoodsCategory } from './entities/goods-category.entity';

@Module({
  imports: [TypeOrmModule.forFeature([GoodsCategory])],
  controllers: [GoodsCategoryController],
  providers: [GoodsCategoryService],
  exports: [GoodsCategoryService],
})
export class GoodsCategoryModule {}
