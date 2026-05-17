import { Injectable, OnModuleInit } from '@nestjs/common'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '@prisma/client'
import * as dotenv from 'dotenv'

// Força a leitura do .env antes da classe iniciar
dotenv.config()

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  constructor() {
    // 1. Criamos o "Motorista" do Postgres apontando para a sua URL
    const adapter = new PrismaPg({
      connectionString: process.env.DATABASE_URL,
    })

    // 2. Entregamos o adaptador para o Prisma Client funcionar!
    super({ adapter })
  }

  async onModuleInit() {
    await this.$connect()
  }
}
