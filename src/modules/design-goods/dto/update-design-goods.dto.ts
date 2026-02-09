import { PartialType } from '@nestjs/swagger';
import { CreateDesignGoodsDto } from './create-design-goods.dto';

export class UpdateDesignGoodsDto extends PartialType(CreateDesignGoodsDto) {}
