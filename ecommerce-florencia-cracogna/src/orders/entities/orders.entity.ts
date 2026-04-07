import { OrderDetail } from '../../orderDetails/entities/orderDetails.entity';
import { User } from '../../users/entities/user.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({
  name: 'orders',
})
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({
    type: 'date',
    nullable: false,
  })
  date!: Date;

  @ManyToOne(() => User, (user) => user.orders, { nullable: false })
  user!: User;

  @OneToOne(() => OrderDetail, (orderDetail) => orderDetail.order, {
    cascade: true,
  })
  @JoinColumn()
  orderDetail!: OrderDetail;
}
