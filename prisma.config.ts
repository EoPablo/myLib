import { defineConfig } from '@prisma/config'

export default defineConfig({
  datasource: {
    // Apague o env('DATABASE_URL') e cole a URL da Vercel direto aqui como texto
    url: 'postgresql://neondb_owner:npg_vK4TgLuo8nFj@ep-morning-sun-acks2yva-pooler.sa-east-1.aws.neon.tech/neondb?sslmode=require',
  },
})
