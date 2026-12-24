import { Entity, Column, OneToMany } from 'typeorm';
import BaseEntity from './base_entity';
import { PaymentMethod } from './payment_method';
import { Order } from './order';

@Entity({ name: 'costumers' })
export class Costumer extends BaseEntity {
  @Column({
    type: 'varchar',
    length: 128,
    nullable: false,
  })
  name: string;

  @Column({
    type: 'varchar',
    length: 128,
    nullable: false,
    unique: true,
  })
  email: string;

  @Column({
    type: 'varchar',
    length: 512,
    nullable: false,
  })
  address: string;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
    unique: true,
  })
  phone: string;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: false,
  })
  password: string;

  @OneToMany(() => PaymentMethod, (paymentMethod) => paymentMethod.costumer, { cascade: true })
  payment_methods: PaymentMethod[];

  @OneToMany(() => Order, (order) => order.costumer, { cascade: true })
  orders: Order[];
}