import { ISalesService, ISale, CreateSaleDto, ISalesRepository } from '../interfaces/sales';

class SalesService implements ISalesService {
  private readonly salesRepository: ISalesRepository;

  constructor(salesRepository: ISalesRepository) {
    this.salesRepository = salesRepository;
  }
  findByUserId(userId: string): Promise<ISale[]> {
    throw new Error('Method not implemented.');
  }

  public async findByClientId(userId: string): Promise<ISale[]> {
    if (!userId) {
      throw new Error('User ID is required to fetch sales');
    }
    return this.salesRepository.findByClientId(userId);
  }

  public async create(userId: string, dto: CreateSaleDto): Promise<ISale> {
    if (!userId) {
      throw new Error('User ID is required to create a sale');
    }

    if (!dto || !dto.total || dto.total <= 0) {
      throw new Error('Invalid sale total amount');
    }

    if (!dto.items || dto.items.length === 0) {
      throw new Error('A sale must contain at least one item');
    }

    return this.salesRepository.create(userId, dto);
  }

  public async findById(saleId: string, userId: string): Promise<ISale | null> {
    if (!saleId || !userId) {
      throw new Error('Sale ID and User ID are required');
    }
    return this.salesRepository.findById(saleId, userId);
  }
}

export default SalesService;