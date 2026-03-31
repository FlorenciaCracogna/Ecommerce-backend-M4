import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({
  name: 'users',
})
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    length: 50,
    nullable: false,
  })
  name: string;

  @Column({
    length: 50,
    nullable: false,
    unique: true,
  })
  email: string;

  @Column({
    length: 20,
    nullable: false,
  })
  password: string;

  @Column({
    type: 'varchar',
    length: 20,
    nullable: false,
  })
  phone: string;

  @Column({
    length: 50,
    nullable: false,
  })
  country: string;

  @Column({
    type: 'text',
    nullable: false,
  })
  address: string;

  @Column({
    length: 50,
    nullable: false,
  })
  city: string;
}

// orders_id: Relación 1:N con orders.
