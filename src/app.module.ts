import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CommonModule } from './common/common.module';
import { DesignGoodsModule } from './modules/design-goods/design-goods.module';
import { GoodsCategoryModule } from './modules/goods-category/goods-category.module';
import { getDatabaseConfig } from './config/database.config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) =>
        getDatabaseConfig(configService),
    }),
    CommonModule,
    DesignGoodsModule,
    GoodsCategoryModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
