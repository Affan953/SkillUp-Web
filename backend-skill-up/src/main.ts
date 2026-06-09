import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Aktifkan CORS untuk frontend Next.js
  app.enableCors({
    origin: '*', // Di production, ganti dengan URL frontend yang spesifik
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // Aktifkan ValidationPipe secara global
  // whitelist: true - abaikan field yang tidak ada di DTO
  // forbidNonWhitelisted: true - throw error jika ada field yang tidak dikenal
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true, // auto-transform payload ke tipe DTO
    }),
  );

  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  console.log(`🚀 Server berjalan di: http://localhost:${port}`);
}
bootstrap();
