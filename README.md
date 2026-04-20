# Proyecto Integrador M4 - Back End

Este proyecto consiste en el desarrollo de un ecommerce tecnológico, una API REST para la gestión de usuarios, productos, categorías y órdenes, utilizando NestJS, Typescript, TypeORM y PostgreSQL.

## Tecnologías utilizadas

- Node.js
- NestJS
- TypeORM
- PostgreSQL
- TypeScript
- JWT (autenticación)
- Bcrypt (encriptación de contraseñas)
- Swagger (documentación de endpoints)

## Estructura del proyecto

El proyecto está organizado en módulos, siguiendo una arquitectura modular:

- **Users**: gestión de usuarios
- **Auth**: autenticación y autorización
- **Products**: gestión de productos
- **Categories**: gestión de categorías
- **Orders**: creación y gestión de órdenes
- **OrderDetails**: detalle de cada orden
- **Files**: carga de imágenes

Además, se utilizan:

- DTOs para validación de datos
- Guards para proteger rutas
- Middlewares para logging

## Autenticación

La aplicación utiliza autenticación basada en JWT.

- El usuario se registra e inicia sesión
- Se genera un token JWT
- El token se envía en las requests a rutas protegidas
- Se valida mediante un AuthGuard

También se implementa control de roles para restringir ciertos accesos.

## Funcionalidades principales

- Registro e inicio de sesión de usuarios
- Gestión de productos y categorías
- Creación de órdenes
- Asociación de productos a órdenes
- Actualización de estado de órdenes
- Carga de imágenes para productos

## Precarga de datos

Se implementa un sistema de seeders que permite cargar datos iniciales de productos y categorías.

- Se ejecuta al iniciar la aplicación
- Evita la duplicación de datos

## Documentación

La API cuenta con documentación interactiva utilizando Swagger.

Disponible en:

```
http://localhost:3000/api
```

## Instalación y ejecución

1. Clonar el repositorio
2. Instalar dependencias:
3. Configurar variables de entorno en el archivo `.env.development`
4. Ejecutar el proyecto:

## Notas

- No se realiza eliminación física de usuarios, se utiliza un campo `isActive` (soft delete) para mantener la integridad de los datos.
- Las contraseñas se almacenan encriptadas.
- Se manejan relaciones entre entidades utilizando TypeORM.
