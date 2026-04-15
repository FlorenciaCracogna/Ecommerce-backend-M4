import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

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

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Ecommerce FT71')
    .setDescription(
      'Esta es una API construida con Nest para ser empleada en el Proyecto Integrador del Módulo 4 de Henry, en la especialidad de Backend',
    )
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);

  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3000);
  console.log(`Servidor escuchando en http://${HOST}:${PORT}`);
}

bootstrap();
