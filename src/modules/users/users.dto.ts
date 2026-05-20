import { ApiProperty } from '@nestjs/swagger'
import { BookStatus } from '@prisma/client'
import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator'

export class CreateUserDTO {
  @ApiProperty({ description: 'User name' })
  @IsString()
  @IsNotEmpty()
  name!: string

  @ApiProperty({ description: 'User email', uniqueItems: true })
  @IsEmail()
  @IsNotEmpty()
  email!: string

  @ApiProperty({ description: 'User password', minLength: 6 })
  @IsString()
  @IsNotEmpty()
  password!: string
}

export class UpdateUserDTO {
  @ApiProperty({ description: 'User name', required: false })
  @IsString()
  @IsOptional()
  name?: string
}

export class UserListItemDTO {
  @ApiProperty()
  id!: string

  @ApiProperty()
  name!: string

  @ApiProperty()
  email!: string

  @ApiProperty()
  createdAt!: string

  @ApiProperty()
  updatedAt!: string
}

class UserBookDTO {
  @ApiProperty() id!: string
  @ApiProperty() name!: string
  @ApiProperty() author!: string
  @ApiProperty({ enum: BookStatus, description: 'Status atual da leitura do livro' })
  status!: BookStatus
  @ApiProperty() userId!: string
}

export class UserFullDTO extends UserListItemDTO {
  @ApiProperty({ type: [UserBookDTO] })
  createdBooks!: UserBookDTO[]
}
