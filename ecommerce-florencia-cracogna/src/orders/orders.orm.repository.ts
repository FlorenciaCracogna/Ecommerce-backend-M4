import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/CreateOrder.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Order } from './entities/orders.entity';
import { In, Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';
import { Product } from '../products/entities/products.entity';
import { OrderDetail } from '../orderDetails/entities/orderDetails.entity';

@Injectable()
export class OrdersOrmRepository {
  constructor(
    @InjectRepository(Order)
    private readonly ordersOrmRepository: Repository<Order>,

    @InjectRepository(User)
    private readonly usersOrmRepository: Repository<User>,

    @InjectRepository(Product)
    private readonly productsOrmRepository: Repository<Product>,

    @InjectRepository(OrderDetail)
    private readonly orderDetailsOrmRepository: Repository<OrderDetail>,
  ) {}

  async getOrder(id: string) {
    const order = await this.ordersOrmRepository.findOne({
      where: { id },
      relations: {
        user: true,
        orderDetail: {
          products: true,
        },
      },
    });

    if (!order) {
      return `Orden con id: ${id} no encontrada`;
    }

    return order;
  }

  async addOrder(orderData: CreateOrderDto) {
    const { userId, products } = orderData;

    const user = await this.usersOrmRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      return `Usuario con id: ${userId} no encontrado`;
    }

    const productIds = products.map((product) => product.id);

    const foundProducts = await this.productsOrmRepository.find({
      where: {
        id: In(productIds),
      },
    });

    const availableProducts = foundProducts.filter(
      (product) => product.stock > 0,
    );

    if (!availableProducts.length) {
      return 'No hay productos disponibles para generar la orden';
    }

    let totalPrice = 0;

    for (const product of availableProducts) {
      totalPrice += Number(product.price);
      product.stock -= 1;
    }

    await this.productsOrmRepository.save(availableProducts);

    const orderDetail = this.orderDetailsOrmRepository.create({
      price: totalPrice,
      products: availableProducts,
    });

    const savedOrderDetail =
      await this.orderDetailsOrmRepository.save(orderDetail);

    const order = this.ordersOrmRepository.create({
      date: new Date(),
      user,
      orderDetail: savedOrderDetail,
    });

    const savedOrder = await this.ordersOrmRepository.save(order);

    return {
      id: savedOrder.id,
      date: savedOrder.date,
      user: {
        id: user.id,
      },
      orderDetail: {
        id: savedOrderDetail.id,
        price: savedOrderDetail.price,
      },
    };
  }
}
