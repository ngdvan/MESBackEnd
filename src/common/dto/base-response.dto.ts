import { ApiProperty } from '@nestjs/swagger';

export class BaseResponseDto<T> {
  @ApiProperty({ example: '200', description: 'Mã trả về' })
  code: string;

  @ApiProperty({ example: 'success', description: 'Thông báo' })
  message: string;

  @ApiProperty({ description: 'Dữ liệu trả về' })
  result: T;

  @ApiProperty({ example: 200, description: 'HTTP status' })
  status: number;

  constructor(result: T, message = 'success', code = '200', status = 200) {
    this.code = code;
    this.message = message;
    this.result = result;
    this.status = status;
  }
}
