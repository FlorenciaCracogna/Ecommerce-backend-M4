import { Category } from '../../categories/entities/categories.entity';
import { OrderDetail } from '../../orderDetails/entities/orderDetails.entity';
import {
  Column,
  Entity,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({
  name: 'products',
})
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({
    length: 50,
    nullable: false,
  })
  name!: string;

  @Column({
    type: 'text',
    nullable: false,
  })
  description!: string;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  price!: number;

  @Column({
    type: 'int',
    nullable: false,
  })
  stock!: number;

  @Column({
    type: 'text',
    default:
      'https://img.freepik.com/foto-gratis/signo-ventas-viernes-negro-luz-neon_23-2151833076.jpg?semt=ais_incoming&w=740&q=80',
  })
  imgUrl!: string;

  @ManyToOne(() => Category, (category) => category.products, {
    nullable: false,
  })
  category!: Category;

  @ManyToMany(() => OrderDetail, (orderDetail) => orderDetail.products)
  orderDetails!: OrderDetail[];
}
