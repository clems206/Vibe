import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { ThrottlerGuard } from '@nestjs/throttler';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ============
  // Global Prefix
  // ============
  app.setGlobalPrefix('api');

  // ============
  // CORS
  // ============
  app.enableCors({
    origin: process.env.NODE_ENV === 'production' ? ['https://creamod3d.com'] : ['http://localhost:3000', 'http://localhost:3001'],
    credentials: true,
  });

  // ============
  // Validation
  // ============
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    })
  );

  // ============
  // Rate Limiting
  // ============
  app.useGlobalGuards(new ThrottlerGuard());

  // ============
  // Swagger
  // ============
  const config = new DocumentBuilder()
    .setTitle('CreaMod3D API')
    .setDescription('API backend pour CreaMod3D')
    .setVersion('1.0')
    .addBearerAuth()
    .addServer('/api')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  // ============
  // Start Server
  // ============
  const port = process.env.PORT || 4000;
  await app.listen(port);

  console.log(`Application is running on: http://localhost:${port}`);
  console.log(`Swagger docs available at: http://localhost:${port}/api/docs`);
}

bootstrap();
