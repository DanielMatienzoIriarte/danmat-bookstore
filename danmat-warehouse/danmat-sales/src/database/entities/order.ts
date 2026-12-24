import { Entity, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import BasicEntity from './base_entity';
import { Costumer } from './costumer';
import { OrderDetail } from './order_detail';

@Entity({ name: 'orders' })
export class Order extends BasicEntity {
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
    name: 'total',
  })
  total: number;

  @Column({
    type: 'jsonb',
    nullable: false,
    name: 'items',
  })
  items: any[];

  // Explicitly map foreign key column name to avoid accidental auto-generated mangling
  @Column({
    type: 'uuid',
    nullable: false,
    name: 'costumer_id',
  })
  costumer_id: string;

  @ManyToOne(() => Costumer, (costumer) => costumer.orders, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'costumer_id' })
  costumer: Costumer;

  @OneToMany(() => OrderDetail, (orderDetail) => orderDetail.order, { cascade: true })
  order_details: OrderDetail[];
}