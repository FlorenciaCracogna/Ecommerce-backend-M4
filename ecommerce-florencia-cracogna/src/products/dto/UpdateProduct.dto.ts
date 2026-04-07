import { Type } from 'class-transformer';
import {
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Min,
} from 'class-validator';

export class UpdateProductDto {
  @IsOptional()
  @IsNumber({}, { message: 'El precio debe ser un número' })
  @Type(() => Number)
  @Min(0, { message: 'El precio no puede ser negativo' })
  price?: number;

  @IsOptional()
  @IsInt({ message: 'El stock debe ser un número' })
  @Type(() => Number)
  @Min(0, { message: 'El stock no puede ser negativo' })
  stock?: number;

  @IsOptional()
  @IsString({ message: 'La URL de la imagen debe ser texto' })
  imgUrl?: string;

  @IsOptional()
  @IsUUID('4', { message: 'El id de la categoría debe ser un UUID válido' })
  categoryId?: string;
}
