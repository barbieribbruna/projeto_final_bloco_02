import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // remove campos extras que não estão no DTO
      forbidNonWhitelisted: true, // dá erro se mandarem campo extra
      transform: true, // transforma tipos automaticamente quando possível
    }),
  );

  await app.listen(3000);
}
bootstrap();
