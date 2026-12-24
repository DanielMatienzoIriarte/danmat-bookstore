import { Repository } from 'typeorm';
import DataSource from '../../config/data-source';
import { Order } from '../../database/entities/order';

export class OrderRepository {
  public static getOrderRepository(): Repository<Order> {
    if (!DataSource.isInitialized) {
      throw new Error('Database connection source is not initialized.');
    }

    return DataSource.getRepository(Order);
  }
}