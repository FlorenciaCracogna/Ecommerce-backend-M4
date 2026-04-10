import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/CreateOrder.dto';
import { OrdersRepository } from './orders.repository';

@Injectable()
export class OrdersService {
  constructor(private readonly ordersRepository: OrdersRepository) {}

  getAllOrder() {
    return this.ordersRepository.getAllOrder();
  }

  getOrderById(id: string) {
    return this.ordersRepository.getOrderById(id);
  }

  addOrder(orderData: CreateOrderDto) {
    return this.ordersRepository.addOrder(orderData);
  }
}
