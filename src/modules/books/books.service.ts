import { Injectable } from '@nestjs/common'
import { PrismaService } from '../../prisma.service'
import { BooksRequestDTO } from './books.dto'

@Injectable()
export class BooksService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.book.findMany()
  }

  findById(id: string) {
    return this.prisma.book.findFirst({
      where: {
        id,
      },
    })
  }

  create(data: BooksRequestDTO) {
    return this.prisma.book.create({
      data,
    })
  }

  update(id: string, data: BooksRequestDTO) {
    return this.prisma.book.update({
      where: {
        id,
      },
      data,
    })
  }

  remove(id: string) {
    return this.prisma.book.delete({
      where: {
        id,
      },
    })
  }
}
