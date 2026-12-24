import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from "typeorm";
import { Order } from "./order";
import BasicEntity from "./base_entity";

@Entity({ name: 'order_details' })
export class OrderDetail extends BasicEntity {
  @PrimaryColumn({
    type: 'uuid',
    name: 'order_id',
  })
  order_id: string;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: false,
    name: 'product_name',
  })
  product_name: string;

  @Column({
    type: 'integer',
    nullable: false,
    name: 'quantity',
  })
  quantity: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
    name: 'unit_price',
  })
  unit_price: number;

  @Column({
    type: 'uuid',
    name: 'product_id',
  })
  product_id: string;

  @ManyToOne(() => Order, (order) => order.order_details, { onDelete: 'CASCADE' })
  order: Order;
}