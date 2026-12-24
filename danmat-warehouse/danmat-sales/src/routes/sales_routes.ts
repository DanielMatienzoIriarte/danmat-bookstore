import { Router } from 'express';
import SalesController from '../controller/sales';
import SalesService from '../service/sales'; // Your concrete service implementation
import SalesRepository from '../database/repositories/sales'; // Your concrete repository
import { requireAuth } from '../middleware/gateway_auth';
import { Order } from '../database/entities/order';
import { OrderRepository } from '../providers/database/order_repository';
import { Repository } from 'typeorm';

const salesRouter = Router();

const orderRepository: Repository<Order> = OrderRepository.getOrderRepository();

// Instantiate dependencies (Dependency Injection)
const salesRepository = new SalesRepository(orderRepository);
const salesService = new SalesService(salesRepository);
const salesController = new SalesController(salesService);

// All sales routes are protected by the gateway authentication middleware
salesRouter.use(requireAuth);

salesRouter.get('/', salesController.getSales);
salesRouter.post('/', salesController.createSale);
salesRouter.get('/:id', salesController.getSaleById);

export default salesRouter;