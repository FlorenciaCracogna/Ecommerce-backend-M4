import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  ParseUUIDPipe,
  UseGuards,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/CreateOrder.dto';
import { AuthGuard } from '../auth/guards/auth.guard';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  getAllOrder() {
    return this.ordersService.getAllOrder();
  }

  @Get(':id')
  @UseGuards(AuthGuard)
  getOrderById(@Param('id', ParseUUIDPipe) id: string) {
    return this.ordersService.getOrderById(id);
  }

  @Post()
  @UseGuards(AuthGuard)
  addOrder(@Body() orderData: CreateOrderDto) {
    return this.ordersService.addOrder(orderData);
  }
}
