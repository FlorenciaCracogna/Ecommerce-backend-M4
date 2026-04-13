import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsNotEmpty,
  IsUUID,
  ValidateNested,
} from 'class-validator';
import { ProductOrderDto } from './ProductOrder.dto';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOrderDto {
  @IsNotEmpty({ message: 'El userId es obligatorio' })
  @IsUUID('4', { message: 'El userId debe ser un UUID válido' })
  @ApiProperty({
    description: 'El id debe ser de tipo UUID versión 4',
    example: 'f121026d-5d6d-49c6-911c-f9c9e23edbea',
  })
  userId!: string;

  @IsArray({ message: 'Productos debe ser un array' })
  @ArrayMinSize(1, { message: 'Debe haber al menos un producto' })
  @ValidateNested({ each: true })
  @Type(() => ProductOrderDto)
  @ApiProperty({
    description: 'Debe ser un array de ids de productos',
    example:
      '[{"id": "0d1d4a52-f0c7-4467-ada9-0705c10b2f75"}, {"id": "4ca754ca-8970-4778-bd45-db1f0ad0517a"}]',
  })
  products!: ProductOrderDto[];
}
