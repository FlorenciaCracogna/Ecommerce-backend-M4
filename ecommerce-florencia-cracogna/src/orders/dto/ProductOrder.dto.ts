import { IsNotEmpty, IsUUID } from 'class-validator';

export class ProductOrderDto {
  @IsNotEmpty({ message: 'El id del producto es obligatorio' })
  @IsUUID('4', { message: 'El id del producto debe ser un UUID válido' })
  id!: string;
}
