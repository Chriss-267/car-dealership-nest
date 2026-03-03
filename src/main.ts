import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // remueve la data extra de los body del request
    forbidNonWhitelisted: true, // lanza error si hay data extra en el body del request
  }));
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
