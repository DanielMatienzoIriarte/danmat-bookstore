import { Repository } from 'typeorm';
import { ISale, CreateSaleDto, ISalesRepository } from '../../interfaces/sales';
import { Order } from '../entities/order';

class SalesRepository implements ISalesRepository{
  private readonly repository: Repository<Order>;

  constructor(repository: Repository<Order>) {
    this.repository = repository;
  }

  /**
   * Retrieves all sales/orders associated with a specific client ID
   */
  public async findByClientId(clientId: string): Promise<ISale[]> {
    const records = await this.repository.find({
      where: { costumer_id: clientId },
      relations: ['costumer'],
    });

    return records.map((record) => this.mapToDomain(record));
  }

  /**
   * Creates and persists a new sale/order for a client ensuring tenant linkage
   */
  public async create(clientId: string, dto: CreateSaleDto): Promise<ISale> {
    const newRecord = this.repository.create({
      costumer_id: clientId,
      total: dto.total,
      items: dto.items,
    });

    const savedRecord = await this.repository.save(newRecord);
    return this.mapToDomain(savedRecord);
  }

  /**
   * Finds a specific sale/order by its ID ensuring it belongs to the requesting client (Tenant Isolation)
   */
  public async findById(saleId: string, clientId: string): Promise<ISale | null> {
    const record = await this.repository.findOne({
      where: { id: saleId, costumer_id: clientId },
    });

    if (!record) {
      return null;
    }

    return this.mapToDomain(record);
  }

  /**
   * Private helper mapper to translate TypeORM database entities into clean domain ISale objects
   */
  private mapToDomain(record: Order): ISale {
    return {
      id: record.id,
      clientId: record.costumer_id,
      total: record.total,
      createdAt: record.created_at,
    };
  }
}

export default SalesRepository;