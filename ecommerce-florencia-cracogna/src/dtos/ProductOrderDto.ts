import { IsUUID } from 'class-validator';

export class ProductOrderDto {
  @IsUUID('4', { message: 'El id del producto debe ser un UUID válido' })
  id: string;
}
