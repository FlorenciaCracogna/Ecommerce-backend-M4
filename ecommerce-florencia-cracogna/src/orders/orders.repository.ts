import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from 'src/dtos/CreateOrderDto';
import { OrdersOrmRepository } from './orders.orm.repository';

@Injectable()
export class OrdersRepository {
  constructor(private readonly ordersOrmRepository: OrdersOrmRepository) {}

  getOrder(id: string) {
    return this.ordersOrmRepository.getOrder(id);
  }

  addOrder(orderData: CreateOrderDto) {
    return this.ordersOrmRepository.addOrder(orderData);
  }
}
