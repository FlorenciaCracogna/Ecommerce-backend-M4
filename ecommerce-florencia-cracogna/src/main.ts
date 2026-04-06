import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, //elimina las propiedades que no esten en DTOs
      forbidNonWhitelisted: true, //lanza un error si hay propiedades de más
      transform: true, //convierte los tipos de string a number (ej)
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
  console.log('Servidor escuchando en puerto 3000');
}
bootstrap();
