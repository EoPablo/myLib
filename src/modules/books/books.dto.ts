import { ApiProperty } from '@nestjs/swagger'
import { BookStatus } from '@prisma/client'
import { IsEnum, IsNotEmpty, IsString } from 'class-validator'

export class BooksRequestDTO {
  @ApiProperty({ description: 'Book name' })
  @IsString()
  @IsNotEmpty()
  name!: string

  @ApiProperty({ description: 'Book author' })
  @IsString()
  @IsNotEmpty()
  author!: string

  @ApiProperty({ description: 'Book Status', enum: BookStatus })
  @IsEnum(BookStatus)
  @IsNotEmpty()
  status!: BookStatus
}

export class BookListItemDTO {
  @ApiProperty() id!: string
  @ApiProperty() name!: string
  @ApiProperty() author!: string
  @ApiProperty() status!: BookStatus
  @ApiProperty({ format: 'date-time' }) createdAt!: string
  @ApiProperty({ format: 'date-time' }) updatedAt!: string
}
