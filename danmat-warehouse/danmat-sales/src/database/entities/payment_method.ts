import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Costumer } from './costumer';
import BasicEntity from './base_entity';

@Entity({ name: 'payment_methods' })
export class PaymentMethod extends BasicEntity {
  // Composite Primary Key & Foreign Key bound cleanly to Costumer
  @PrimaryColumn({
    type: 'uuid',
    name: 'costumer_id',
  })
  costumer_id: string;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: false,
    name: 'card_number',
  })
  card_number: string;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: false,
    name: 'card_owner',
  })
  card_owner: string;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: true,
    name: 'secret',
  })
  secret: string | null;

  @Column({
    type: 'varchar',
    length: 10,
    nullable: false,
    name: 'exp_date',
  })
  exp_date: string;

  @ManyToOne(() => Costumer, (costumer) => costumer.payment_methods, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'costumer_id' })
  costumer: Costumer;
}