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
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  getAllOrder() {
    return this.ordersService.getAllOrder();
  }

  @Get(':id')
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  getOrderById(@Param('id', ParseUUIDPipe) id: string) {
    return this.ordersService.getOrderById(id);
  }

  @Post()
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  addOrder(@Body() orderData: CreateOrderDto) {
    return this.ordersService.addOrder(orderData);
  }
}
