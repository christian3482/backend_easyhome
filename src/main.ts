import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

import * as express from 'express';

import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

async function bootstrap() {

  // 👇 IMPORTANTE
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: false,
    }),
  );

  app.use(express.json());

  // 👇 HABILITAR CORS
  app.enableCors();

  // 👇 SERVIR ARCHIVOS ESTÁTICOS (IMÁGENES)
  app.useStaticAssets(
    join(__dirname, '..', 'uploads'),
    {
      prefix: '/uploads/',
    },
  );

  await app.listen(process.env.PORT ?? 3000, '0.0.0.0');

  console.log(`SERVIDOR CORRIENDO EN: http://localhost:3000`);
}

bootstrap();