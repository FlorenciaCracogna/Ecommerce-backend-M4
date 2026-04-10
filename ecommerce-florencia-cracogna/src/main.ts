import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const HOST = process.env.HOST;
  const PORT = process.env.PORT;

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, //elimina las propiedades que no esten en DTOs
      forbidNonWhitelisted: true, //lanza un error si hay propiedades de más
      transform: true, //permite conviertir los tipos de string a number
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
  console.log(`Servidor escuchando en http://${HOST}:${PORT}`);
}
bootstrap();
