import { Order } from '../../orders/entities/orders.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity({
  name: 'users',
})
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({
    length: 50,
    nullable: false,
  })
  name!: string;

  @Column({
    length: 50,
    nullable: false,
    unique: true,
  })
  email!: string;

  @Column({
    length: 70,
    nullable: false,
  })
  password!: string;

  @Column({
    type: 'varchar',
    length: 20,
    nullable: false,
  })
  phone!: number;

  @Column({
    length: 50,
    nullable: false,
  })
  country!: string;

  @Column({
    type: 'text',
    nullable: false,
  })
  address!: string;

  @Column({
    length: 50,
    nullable: false,
  })
  city!: string;

  @Column({
    type: 'boolean',
    default: false,
  })
  isAdmin!: boolean;

  @OneToMany(() => Order, (order) => order.user)
  orders!: Order[];
}
