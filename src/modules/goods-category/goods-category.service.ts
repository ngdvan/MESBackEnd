import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull, Like } from 'typeorm';
import { GoodsCategory } from './entities/goods-category.entity';
import { CreateGoodsCategoryDto } from './dto/create-goods-category.dto';
import { UpdateGoodsCategoryDto } from './dto/update-goods-category.dto';
import { QueryGoodsCategoryDto } from './dto/query-goods-category.dto';
import { GoodsCategoryResponseDto } from './dto/goods-category-response.dto';

@Injectable()
export class GoodsCategoryService {
  constructor(
    @InjectRepository(GoodsCategory)
    private readonly categoryRepository: Repository<GoodsCategory>,
  ) {}

  /**
   * Tạo danh mục mới
   */
  async create(createDto: CreateGoodsCategoryDto): Promise<GoodsCategory> {
    if (createDto.parentId) {
      const parent = await this.categoryRepository.findOne({
        where: { id: createDto.parentId, isDeleted: 0 },
      });
      if (!parent) {
        throw new NotFoundException('Danh mục cha không tồn tại');
      }
      
      createDto.grade = parent.grade + 1;
      
      createDto.parentName = parent.name;
    } else {
      createDto.grade = 1;
      createDto.parentName = undefined;
    }

    const category = this.categoryRepository.create(createDto);
    return await this.categoryRepository.save(category);
  }

  /**
   * Lấy danh sách tất cả danh mục (có phân trang)
   */
  async findAll(queryDto: QueryGoodsCategoryDto): Promise<{
    data: GoodsCategory[];
    total: number;
    page: number;
    pageSize: number;
  }> {
    const { page = 1, pageSize = 20, ...filters } = queryDto;
    
    const where: any = { isDeleted: 0 };
    
    if (filters.name) {
      where.name = Like(`%${filters.name}%`);
    }
    if (filters.parentId !== undefined) {
      where.parentId = filters.parentId || IsNull();
    }
    if (filters.grade !== undefined) {
      where.grade = filters.grade;
    }
    if (filters.enable !== undefined) {
      where.enable = filters.enable;
    }
    if (filters.providerId) {
      where.providerId = filters.providerId;
    }

    const [data, total] = await this.categoryRepository.findAndCount({
      where,
      order: { sort: 'ASC', gmtCreate: 'DESC' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });

    return { data, total, page, pageSize };
  }

  /**
   * Lấy cây danh mục (tree structure)
   */
  async getTree(providerId?: string): Promise<GoodsCategoryResponseDto[]> {
    const where: any = { isDeleted: 0, parentId: IsNull() };
    if (providerId) {
      where.providerId = providerId;
    }

    // Lấy tất cả danh mục cấp 1 (không có parent)
    const rootCategories = await this.categoryRepository.find({
      where,
      order: { sort: 'ASC', gmtCreate: 'DESC' },
    });

    // Đệ quy để build tree
    return await Promise.all(
      rootCategories.map(category => this.buildCategoryTree(category)),
    );
  }

  /**
   * Build tree đệ quy
   */
  private async buildCategoryTree(category: GoodsCategory): Promise<GoodsCategoryResponseDto> {
    const children = await this.categoryRepository.find({
      where: { parentId: category.id, isDeleted: 0 },
      order: { sort: 'ASC', gmtCreate: 'DESC' },
    });

    const childrenTree = await Promise.all(
      children.map(child => this.buildCategoryTree(child)),
    );

    return {
      id: category.id,
      name: category.name,
      parentId: category.parentId,
      parentName: category.parentName,
      grade: category.grade,
      enable: category.enable,
      sort: category.sort,
      providerId: category.providerId,
      processProviderId: category.processProviderId,
      gmtCreate: category.gmtCreate?.toISOString(),
      gmtModified: category.gmtModified?.toISOString(),
      gmtDeleted: category.gmtDeleted?.toISOString(),
      isDeleted: category.isDeleted,
      sonGoodsCategoryList: childrenTree,
    };
  }

  /**
   * Lấy chi tiết danh mục theo ID
   */
  async findOne(id: string): Promise<GoodsCategory> {
    const category = await this.categoryRepository.findOne({
      where: { id, isDeleted: 0 },
      relations: ['parent', 'children'],
    });

    if (!category) {
      throw new NotFoundException('Không tìm thấy danh mục');
    }

    return category;
  }

  /**
   * Cập nhật danh mục
   */
  async update(id: string, updateDto: UpdateGoodsCategoryDto): Promise<GoodsCategory> {
    const category = await this.findOne(id);

    if (updateDto.parentId !== undefined) {
      if (updateDto.parentId === null) {
        updateDto.grade = 1;
        updateDto.parentName = undefined;
      } else {
        if (updateDto.parentId === id) {
          throw new BadRequestException('Không thể set danh mục cha là chính nó');
        }
        
        const parent = await this.categoryRepository.findOne({
          where: { id: updateDto.parentId, isDeleted: 0 },
        });
        if (!parent) {
          throw new NotFoundException('Danh mục cha không tồn tại');
        }

        updateDto.grade = parent.grade + 1;
        updateDto.parentName = parent.name;
      }
    }

    Object.assign(category, updateDto);
    return await this.categoryRepository.save(category);
  }

  /**
   * Xóa mềm danh mục
   */
  async remove(id: string): Promise<void> {
    const category = await this.findOne(id);

    // Kiểm tra xem có danh mục con không
    const childCount = await this.categoryRepository.count({
      where: { parentId: id, isDeleted: 0 },
    });

    if (childCount > 0) {
      throw new BadRequestException('Không thể xóa danh mục có danh mục con');
    }

    category.isDeleted = 1;
    await this.categoryRepository.save(category);
    await this.categoryRepository.softDelete(id);
  }

  /**
   * Xóa cứng danh mục
   */
  async hardRemove(id: string): Promise<void> {
    const category = await this.categoryRepository.findOne({ where: { id } });
    if (!category) {
      throw new NotFoundException('Không tìm thấy danh mục');
    }

    // Kiểm tra xem có danh mục con không
    const childCount = await this.categoryRepository.count({
      where: { parentId: id },
    });

    if (childCount > 0) {
      throw new BadRequestException('Không thể xóa danh mục có danh mục con');
    }

    await this.categoryRepository.delete(id);
  }
}
