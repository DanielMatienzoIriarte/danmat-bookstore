export interface ISale {
  id: string;
  clientId: string;
  total: number;
  createdAt: Date;
}

export interface CreateSaleDto {
  total: number;
  items: Array<{ productId: string; quantity: number; price: number }>;
}

export interface ISalesService {
  findByClientId(clientId: string): Promise<ISale[]>;
  create(clientId: string, dto: CreateSaleDto): Promise<ISale>;
  findById(saleId: string, clientId: string): Promise<ISale | null>;
}

export interface ISalesRepository {
  findByClientId(clientId: string): Promise<ISale[]>;
  create(clientId: string, dto: CreateSaleDto): Promise<ISale>;
  findById(saleId: string, clientId: string): Promise<ISale | null>;
}
