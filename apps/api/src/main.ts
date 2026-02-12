import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import { ValidationPipe, Logger } from '@nestjs/common'
import helmet from 'helmet'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  // Security middleware
  app.use(helmet())

  // Global validation for all incoming DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // strip unknown properties
      forbidNonWhitelisted: true, // reject unknown properties
      transform: true, // auto-transform payloads to DTO instances
    }),
  )

  // Optionally: enable CORS if API is called from frontend
  app.enableCors({
    origin: process.env.CORS_ORIGIN || '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
  })

  const port = process.env.API_PORT ?? 3001
  await app.listen(port)
  Logger.log(`🚀 API running on http://localhost:${port}`)
}
bootstrap()
