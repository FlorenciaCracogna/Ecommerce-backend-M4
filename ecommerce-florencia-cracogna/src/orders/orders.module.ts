import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './orders.entity';
import { User } from 'src/users/user.entity';
import { Product } from 'src/products/products.entity';
import { OrderDetail } from 'src/orderDetails/orderDetails.entity';
import { OrdersRepository } from './orders.repository';
import { OrdersOrmRepository } from './orders.orm.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Order, User, Product, OrderDetail])],
  controllers: [OrdersController],
  providers: [OrdersService, OrdersRepository, OrdersOrmRepository],
})
export class OrdersModule {}
