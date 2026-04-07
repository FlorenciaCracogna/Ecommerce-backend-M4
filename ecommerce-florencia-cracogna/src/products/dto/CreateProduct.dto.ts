import { Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @IsNotEmpty({ message: 'El nombre del producto es obligatorio' })
  @IsString({ message: 'El nombre debe ser un texto' })
  name!: string;

  @IsNotEmpty({ message: 'La descripción del producto es obligatoria' })
  @IsString({ message: 'La descripción debe ser un texto' })
  description!: string;

  @IsNotEmpty({ message: 'El precio es obligatorio' })
  @Type(() => Number)
  @IsNumber({}, { message: 'El precio debe ser un número' })
  @Min(0, { message: 'El precio no puede ser negativo' })
  price!: number;

  @IsNotEmpty({ message: 'El stock es obligatorio' })
  @Type(() => Number)
  @IsInt({ message: 'El stock debe ser un número entero' })
  @Min(0, { message: 'El stock no puede ser negativo' })
  stock!: number;

  @IsOptional()
  @IsString({ message: 'La URL de la imágen debe ser texto' })
  imgUrl?: string;

  @IsNotEmpty({ message: 'La categoría es obligatoria' })
  @IsUUID('4', { message: 'El id de la categoría debe ser un UUID válido' })
  categoryId!: string;
}
