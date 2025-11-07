import { NestFactory } from '@nestjs/core';
import { ToDoListModule } from './to-do-list/to-do-list.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(ToDoListModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Удаляет лишние поля из DTO
      forbidNonWhitelisted: true, // Запрещает запросы с лишними полями
      transform: true, // Автоматически преобразует входящие данные в экземпляры DTO
    }),
  );
  await app.init();
  await app.listen(5050);
  console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();
