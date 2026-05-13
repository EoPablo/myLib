import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
} from '@nestjs/common'
import { ApiResponse } from '@nestjs/swagger'
import { BookListItemDTO, BooksRequestDTO } from './books.dto'
import { BooksService } from './books.service'

@Controller({
  version: '1',
  path: 'books',
})
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  @ApiResponse({
    type: [BookListItemDTO],
  })
  findAll() {
    return this.booksService.findAll()
  }

  @Get(':id')
  @ApiResponse({
    type: BookListItemDTO,
  })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    const book = await this.booksService.findById(id)
    if (!book) {
      throw new HttpException('Book not found', HttpStatus.NOT_FOUND)
    }
    return book
  }

  @Post()
  @ApiResponse({
    type: BookListItemDTO,
  })
  create(@Body() data: BooksRequestDTO) {
    return this.booksService.create(data)
  }

  @Put(':id')
  @ApiResponse({
    type: BookListItemDTO,
  })
  async update(@Param('id', ParseUUIDPipe) id: string, @Body() data: BooksRequestDTO) {
    const book = await this.booksService.findById(id)
    if (!book) {
      throw new HttpException('Book not found', HttpStatus.NOT_FOUND)
    }
    return this.booksService.update(id, data)
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    const book = await this.booksService.findById(id)
    if (!book) {
      throw new HttpException('Book not found', HttpStatus.NOT_FOUND)
    }
    return this.booksService.remove(id)
  }
}
