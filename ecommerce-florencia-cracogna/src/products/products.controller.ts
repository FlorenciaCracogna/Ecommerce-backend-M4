import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  Put,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { Product } from './products.entity';
import { AuthGuard } from 'src/auth/guards/auth.guard';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  getAllProducts(@Query('page') page?: string, @Query('limit') limit?: string) {
    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    const validPage = !isNaN(pageNumber) && pageNumber > 0 ? pageNumber : 1;
    const validLimit = !isNaN(limitNumber) && limitNumber > 0 ? limitNumber : 5;

    return this.productsService.getAllProducts(validPage, validLimit);
  }

  @Get(':id')
  getProductById(@Param('id') id: string) {
    return this.productsService.getProductsById(id);
  }

  @Post('seeder')
  seedProducts() {
    return this.productsService.addProducts();
  }

  @Post()
  @UseGuards(AuthGuard)
  createProduct(@Body() product: Partial<Product>) {
    //VALIDACIONES
    const { name, description, price, stock } = product;
    if (!name || !description || !price || !stock) {
      return 'Los campos de nombre, descripción, precio y stock son obligatorios';
    }
    return this.productsService.createProduct(product);
  }

  @Put(':id')
  @UseGuards(AuthGuard)
  updateProduct(
    @Param('id') id: string,
    @Body() productData: Partial<Product>,
  ) {
    //VALIDACIONES
    if ('name' in productData || 'description' in productData) {
      return 'El nombre y la descripción del producto no se pueden modificar';
    }
    return this.productsService.updateProduct(id, productData);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  deleteProduct(@Param('id') id: string) {
    return this.productsService.deleteProduct(id);
  }
}
