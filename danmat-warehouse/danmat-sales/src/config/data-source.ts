import { DataSource, DataSourceOptions } from "typeorm";
import { SeederOptions } from 'typeorm-extension';
import config from "./config";
//import InitSeeder from '../database/seeders/init.seeder';
import BasicEntity from "../database/entities/base_entity";
import { Costumer } from "../database/entities/costumer";
import { OrderDetail } from "../database/entities/order_detail";
import { Order } from "../database/entities/order";
import { PaymentMethod } from "../database/entities/payment_method";

const options: DataSourceOptions & SeederOptions = {
  type: 'postgres',
  host: config.POSTGRES_HOST,
  port: config.POSTGRES_PORT,
  username: config.POSTGRES_USERNAME,
  password: config.POSTGRES_PASSWORD,
  database: config.POSTGRES_DB,
  synchronize: false,
  logging: true,
  entities: [BasicEntity, Costumer, OrderDetail, Order, PaymentMethod],
  migrations: [
      'src/database/migrations/*.ts',
  ],
  seeds: [
      //InitSeeder
  ],
};

export default new DataSource(options);
