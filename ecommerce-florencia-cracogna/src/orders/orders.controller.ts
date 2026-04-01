import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './create-order.dto';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get(':id')
  getOrder(@Param('id') id: string) {
    return this.ordersService.getOrder(id);
  }

  @Post()
  addOrder(@Body() orderData: CreateOrderDto) {
    const { userId, products } = orderData;
    if (!userId || !products || !products.length) {
      return 'Los campos userId y products son obligatorios';
    }

    return this.ordersService.addOrder(orderData);
  }
}
