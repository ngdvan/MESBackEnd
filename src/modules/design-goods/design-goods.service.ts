import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DesignGoods } from './entities/design-goods.entity';
import { DesignGoodsAttribute } from './entities/design-goods-attribute.entity';
import { DesignGoodsRoleUser, RoleType } from './entities/design-goods-role-user.entity';
import { DesignGoodsTag } from './entities/design-goods-tag.entity';
import { CreateDesignGoodsDto } from './dto/create-design-goods.dto';
import { UpdateDesignGoodsDto } from './dto/update-design-goods.dto';
import { DesignGoodsResponseDto } from './dto/design-goods-response.dto';

@Injectable()
export class DesignGoodsService {
  constructor(
    @InjectRepository(DesignGoods)
    private readonly designGoodsRepository: Repository<DesignGoods>,
    @InjectRepository(DesignGoodsAttribute)
    private readonly attributeRepository: Repository<DesignGoodsAttribute>,
    @InjectRepository(DesignGoodsRoleUser)
    private readonly roleUserRepository: Repository<DesignGoodsRoleUser>,
    @InjectRepository(DesignGoodsTag)
    private readonly tagRepository: Repository<DesignGoodsTag>,
  ) {}

  async create(createDto: CreateDesignGoodsDto): Promise<DesignGoodsResponseDto> {
    const designGoods = this.designGoodsRepository.create(createDto);

    if (createDto.attributes?.length) {
      designGoods.attributes = createDto.attributes.map(attr =>
        this.attributeRepository.create(attr)
      );
      this.updateColorAndSizeFields(designGoods);
    }

    if (createDto.roleUsers?.length) {
      designGoods.roleUsers = createDto.roleUsers.map(ru =>
        this.roleUserRepository.create(ru)
      );
    }

    if (createDto.tags?.length) {
      designGoods.tags = createDto.tags.map(tag =>
        this.tagRepository.create(tag)
      );
    }

    const saved = await this.designGoodsRepository.save(designGoods);
    return this.mapToResponseDto(await this.findOne(saved.id));
  }

  async findAll(): Promise<DesignGoodsResponseDto[]> {
    const goods = await this.designGoodsRepository.find({
      where: { isDeleted: 0 },
      relations: ['attributes', 'roleUsers', 'tags'],
      order: { gmtCreate: 'DESC' },
    });
    return goods.map(g => this.mapToResponseDto(g));
  }

  async findOne(id: string): Promise<DesignGoods> {
    const designGoods = await this.designGoodsRepository.findOne({
      where: { id, isDeleted: 0 },
      relations: ['attributes', 'roleUsers', 'tags'],
    });

    if (!designGoods) {
      throw new NotFoundException(`Design goods with ID ${id} not found`);
    }

    return designGoods;
  }

  async findOneResponse(id: string): Promise<DesignGoodsResponseDto> {
    const designGoods = await this.findOne(id);
    return this.mapToResponseDto(designGoods);
  }

  async update(id: string, updateDto: UpdateDesignGoodsDto): Promise<DesignGoodsResponseDto> {
    const designGoods = await this.findOne(id);

    Object.assign(designGoods, updateDto);

    if (updateDto.attributes) {
      await this.attributeRepository.delete({ designGoodsId: id });
      designGoods.attributes = updateDto.attributes.map(attr =>
        this.attributeRepository.create({ ...attr, designGoodsId: id })
      );
      this.updateColorAndSizeFields(designGoods);
    }

    if (updateDto.roleUsers) {
      await this.roleUserRepository.delete({ designGoodsId: id });
      designGoods.roleUsers = updateDto.roleUsers.map(ru =>
        this.roleUserRepository.create({ ...ru, designGoodsId: id })
      );
    }

    if (updateDto.tags) {
      await this.tagRepository.delete({ designGoodsId: id });
      designGoods.tags = updateDto.tags.map(tag =>
        this.tagRepository.create({ ...tag, designGoodsId: id })
      );
    }

    const saved = await this.designGoodsRepository.save(designGoods);
    return this.mapToResponseDto(await this.findOne(saved.id));
  }

  async remove(id: string): Promise<void> {
    const designGoods = await this.findOne(id);
    designGoods.isDeleted = 1;
    await this.designGoodsRepository.save(designGoods);
  }

  private updateColorAndSizeFields(designGoods: DesignGoods): void {
    const colorIds: string[] = [];
    const colorNames: string[] = [];
    const colorNumbers: string[] = [];
    const sizeIds: string[] = [];
    const sizeNames: string[] = [];

    designGoods.attributes?.forEach(attr => {
      if (attr.colorId) colorIds.push(attr.colorId);
      if (attr.color) colorNames.push(attr.color);
      if (attr.colorNumber) colorNumbers.push(attr.colorNumber);
      if (attr.sizeId) sizeIds.push(attr.sizeId);
      if (attr.size) sizeNames.push(attr.size);
    });

    designGoods.colourIds = colorIds.join(',');
    designGoods.colourNames = colorNames.join(',');
    designGoods.colourNumbers = colorNumbers.join(',');
    designGoods.colourNamesAndNumbers = colorNames.map((name, i) => 
      colorNumbers[i] ? `${name}` : name
    ).join(',');
    designGoods.sizeIds = sizeIds.join(',');
    designGoods.sizeNames = sizeNames.join(',');
  }

  private mapToResponseDto(designGoods: DesignGoods): DesignGoodsResponseDto {
    const documentMaker = designGoods.roleUsers?.find(
      ru => ru.roleType === RoleType.DOCUMENT_MAKER
    );
    const designer = designGoods.roleUsers?.find(
      ru => ru.roleType === RoleType.DESIGNER
    )?.userName;
    const sampleDesigner = designGoods.roleUsers?.find(
      ru => ru.roleType === RoleType.SAMPLE_DESIGNER
    )?.userName;
    const sampleMaker = designGoods.roleUsers?.find(
      ru => ru.roleType === RoleType.SAMPLE_MAKER
    )?.userName;
    const orderMaker = designGoods.roleUsers?.find(
      ru => ru.roleType === RoleType.ORDER_MAKER
    )?.userName;
    const craftMaker = designGoods.roleUsers?.find(
      ru => ru.roleType === RoleType.CRAFT_MAKER
    )?.userName;

    return {
      ...designGoods,
      designGoodsAttributeRequestDTOList: designGoods.attributes || [],
      designGoodsRoleUserList: designGoods.roleUsers || [],
      designGoodsTagMappingResponseDTOS: designGoods.tags || [],
      documentMaker: documentMaker || null,
      designer: designer || null,
      sampleDesigner: sampleDesigner || null,
      sampleMaker: sampleMaker || null,
      orderMaker: orderMaker || null,
      craftMaker: craftMaker || null,
    };
  }
}
