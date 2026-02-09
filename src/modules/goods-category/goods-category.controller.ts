import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { GoodsCategoryService } from './goods-category.service';
import { CreateGoodsCategoryDto } from './dto/create-goods-category.dto';
import { UpdateGoodsCategoryDto } from './dto/update-goods-category.dto';
import { QueryGoodsCategoryDto } from './dto/query-goods-category.dto';
import { GoodsCategoryResponseDto } from './dto/goods-category-response.dto';

@ApiTags('Goods Category - Danh mục sản phẩm')
@Controller('goods-category')
export class GoodsCategoryController {
  constructor(private readonly categoryService: GoodsCategoryService) {}

  @Post()
  @ApiOperation({ summary: 'Tạo danh mục sản phẩm mới' })
  @ApiResponse({ status: 201, description: 'Tạo thành công' })
  @ApiResponse({ status: 400, description: 'Dữ liệu không hợp lệ' })
  async create(@Body() createDto: CreateGoodsCategoryDto) {
    return await this.categoryService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lấy danh sách danh mục (có phân trang)' })
  @ApiResponse({ status: 200, description: 'Lấy thành công' })
  async findAll(@Query() queryDto: QueryGoodsCategoryDto) {
    return await this.categoryService.findAll(queryDto);
  }

  @Get('tree')
  @ApiOperation({ summary: 'Lấy cây danh mục (tree structure)' })
  @ApiResponse({ 
    status: 200, 
    description: 'Lấy thành công',
    type: [GoodsCategoryResponseDto],
  })
  @ApiQuery({ name: 'providerId', required: false, description: 'ID nhà cung cấp' })
  async getTree(@Query('providerId') providerId?: string) {
    return await this.categoryService.getTree(providerId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Lấy chi tiết danh mục theo ID' })
  @ApiResponse({ status: 200, description: 'Lấy thành công' })
  @ApiResponse({ status: 404, description: 'Không tìm thấy danh mục' })
  async findOne(@Param('id') id: string) {
    return await this.categoryService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Cập nhật danh mục' })
  @ApiResponse({ status: 200, description: 'Cập nhật thành công' })
  @ApiResponse({ status: 404, description: 'Không tìm thấy danh mục' })
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdateGoodsCategoryDto,
  ) {
    return await this.categoryService.update(id, updateDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Xóa mềm danh mục' })
  @ApiResponse({ status: 200, description: 'Xóa thành công' })
  @ApiResponse({ status: 404, description: 'Không tìm thấy danh mục' })
  @ApiResponse({ status: 400, description: 'Không thể xóa danh mục có danh mục con' })
  async remove(@Param('id') id: string) {
    await this.categoryService.remove(id);
    return { message: 'Xóa danh mục thành công' };
  }

  @Delete(':id/hard')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Xóa cứng danh mục' })
  @ApiResponse({ status: 200, description: 'Xóa thành công' })
  @ApiResponse({ status: 404, description: 'Không tìm thấy danh mục' })
  async hardRemove(@Param('id') id: string) {
    await this.categoryService.hardRemove(id);
    return { message: 'Xóa vĩnh viễn danh mục thành công' };
  }
}
