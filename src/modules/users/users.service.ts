import { Injectable } from '@nestjs/common'
import { PrismaService } from '../../prisma.service'
import { CreateUserDTO, UpdateUserDTO } from './users.dto'

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.users.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        updatedAt: true,
      },
    })
  }

  findById(id: string) {
    return this.prisma.users.findFirst({
      where: {
        id,
      },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        updatedAt: true,
        createdBooks: {
          select: {
            id: true,
            name: true,
            author: true,
            status: true,
          },
        },
      },
    })
  }

  findByEmail(email: string) {
    return this.prisma.users.findFirst({
      where: {
        email,
      },
    })
  }

  create(data: CreateUserDTO) {
    return this.prisma.users.create({
      data,
    })
  }

  update(id: string, data: UpdateUserDTO) {
    return this.prisma.users.update({
      where: {
        id,
      },
      data,
    })
  }

  async remove(id: string) {
    await this.prisma.users.delete({
      where: {
        id,
      },
    })
  }
}
