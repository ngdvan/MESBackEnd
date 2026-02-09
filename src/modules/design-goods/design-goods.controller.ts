import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { DesignGoodsService } from './design-goods.service';
import { CreateDesignGoodsDto } from './dto/create-design-goods.dto';
import { UpdateDesignGoodsDto } from './dto/update-design-goods.dto';
import { DesignGoodsResponseDto } from './dto/design-goods-response.dto';

@ApiTags('Design Goods - Quản lý sản phẩm thiết kế')
@Controller('design-goods')
export class DesignGoodsController {
  constructor(private readonly designGoodsService: DesignGoodsService) {}

  @Post()
  @ApiOperation({ summary: 'Tạo mới sản phẩm thiết kế' })
  @ApiResponse({
    status: 201,
    description: 'Tạo thành công',
    type: DesignGoodsResponseDto,
  })
  async create(
    @Body() createDto: CreateDesignGoodsDto,
  ): Promise<DesignGoodsResponseDto> {
    return this.designGoodsService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lấy danh sách tất cả sản phẩm thiết kế' })
  @ApiResponse({
    status: 200,
    description: 'Lấy danh sách thành công',
    type: [DesignGoodsResponseDto],
  })
  async findAll(): Promise<DesignGoodsResponseDto[]> {
    return this.designGoodsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Lấy chi tiết sản phẩm thiết kế theo ID' })
  @ApiParam({ name: 'id', description: 'ID sản phẩm thiết kế' })
  @ApiResponse({
    status: 200,
    description: 'Lấy chi tiết thành công',
    type: DesignGoodsResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Không tìm thấy sản phẩm',
  })
  async findOne(@Param('id') id: string): Promise<DesignGoodsResponseDto> {
    return this.designGoodsService.findOneResponse(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Cập nhật sản phẩm thiết kế' })
  @ApiParam({ name: 'id', description: 'ID sản phẩm thiết kế' })
  @ApiResponse({
    status: 200,
    description: 'Cập nhật thành công',
    type: DesignGoodsResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Không tìm thấy sản phẩm',
  })
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdateDesignGoodsDto,
  ): Promise<DesignGoodsResponseDto> {
    return this.designGoodsService.update(id, updateDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Xóa sản phẩm thiết kế (soft delete)' })
  @ApiParam({ name: 'id', description: 'ID sản phẩm thiết kế' })
  @ApiResponse({
    status: 204,
    description: 'Xóa thành công',
  })
  @ApiResponse({
    status: 404,
    description: 'Không tìm thấy sản phẩm',
  })
  async remove(@Param('id') id: string): Promise<void> {
    return this.designGoodsService.remove(id);
  }
}
