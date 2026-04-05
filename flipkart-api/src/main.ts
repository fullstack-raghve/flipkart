import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:4173'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // Serve uploaded files as static assets
  const express = app.getHttpAdapter().getInstance();
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const serveStatic = require('serve-static');
  express.use('/uploads', serveStatic('uploads'));

  const config = new DocumentBuilder()
    .setTitle('Flipkart Admin API')
    .setDescription(
      'REST API for Flipkart clone.\n\n' +
      '**Public endpoints** match DummyJSON contract — set `VITE_API_URL=http://localhost:3001` in the frontend.\n\n' +
      '**Admin endpoints** require a Bearer JWT. Login via `POST /auth/admin/login`, then click **Authorize** above.',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('products', 'Public product endpoints (DummyJSON-compatible)')
    .addTag('categories', 'Public category endpoints')
    .addTag('banners', 'Public hero banner endpoints')
    .addTag('admin-products', 'Admin product management (JWT required)')
    .addTag('admin-categories', 'Admin category management (JWT required)')
    .addTag('admin-banners', 'Admin hero banner management (JWT required)')
    .addTag('upload', 'Image upload (JWT required)')
    .addTag('auth', 'Admin authentication')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(process.env.PORT ?? 3001);
  console.log(`🚀 API running at http://localhost:${process.env.PORT ?? 3001}`);
  console.log(`📖 Swagger docs at http://localhost:${process.env.PORT ?? 3001}/api/docs`);
}
bootstrap();
