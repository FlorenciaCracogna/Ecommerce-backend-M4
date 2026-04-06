import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from 'src/dtos/CreateOrderDto';
import { OrdersRepository } from './orders.repository';

@Injectable()
export class OrdersService {
  constructor(private readonly ordersRepository: OrdersRepository) {}

  getOrder(id: string) {
    return this.ordersRepository.getOrder(id);
  }

  addOrder(orderData: CreateOrderDto) {
    return this.ordersRepository.addOrder(orderData);
  }
}
