import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { ISalesService, CreateSaleDto } from '../interfaces/sales';

class SalesController {
  private readonly salesService: ISalesService;

  constructor(salesService: ISalesService) {
    this.salesService = salesService;
  }

  public getSales = async (req: Request, res: Response): Promise<void> => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        res.status(StatusCodes.UNAUTHORIZED).json({
          status: StatusCodes.UNAUTHORIZED,
          message: 'Unauthorized: User context missing',
          data: {},
        });
        return;
      }

      const sales = await this.salesService.findByClientId(userId);

      res.status(StatusCodes.OK).json({
        status: StatusCodes.OK,
        message: 'Sales retrieved successfully',
        data: sales,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Internal server error';
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
        status: StatusCodes.INTERNAL_SERVER_ERROR,
        message,
        data: {},
      });
    }
  };

  public createSale = async (req: Request, res: Response): Promise<void> => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        res.status(StatusCodes.UNAUTHORIZED).json({
          status: StatusCodes.UNAUTHORIZED,
          message: 'Unauthorized: User context missing',
          data: {},
        });
        return;
      }

      const saleDto = this.validateCreateSaleBody(req.body);

      const newSale = await this.salesService.create(userId, saleDto);

      res.status(StatusCodes.CREATED).json({
        status: StatusCodes.CREATED,
        message: 'Sale created successfully',
        data: newSale,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Bad request';
      res.status(StatusCodes.BAD_REQUEST).json({
        status: StatusCodes.BAD_REQUEST,
        message,
        data: {},
      });
    }
  };

  public getSaleById = async (req: Request, res: Response): Promise<void> => {
    try {
      const userId = req.user?.id;
      const { id } = req.params;

      if (!userId || !id) {
        res.status(StatusCodes.BAD_REQUEST).json({
          status: StatusCodes.BAD_REQUEST,
          message: 'Missing user context or sale identifier',
          data: {},
        });

        return;
      }

      const sale = await this.salesService.findById(id, userId);

      if (!sale) {
        res.status(StatusCodes.NOT_FOUND).json({
          status: StatusCodes.NOT_FOUND,
          message: 'Sale not found',
          data: {},
        });

        return;
      }

      res.status(StatusCodes.OK).json({
        status: StatusCodes.OK,
        message: 'Sale found',
        data: sale,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Internal server error';
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
        status: StatusCodes.INTERNAL_SERVER_ERROR,
        message,
        data: {},
      });
    }
  };

  private validateCreateSaleBody(body: unknown): CreateSaleDto {
    if (!body || typeof body !== 'object') {
      throw new Error('Invalid request payload');
    }

    const { total, items } = body as Record<string, unknown>;

    if (typeof total !== 'number') {
      throw new Error('Missing or invalid "total" field');
    }

    if (!Array.isArray(items) || items.length === 0) {
      throw new Error('Missing or invalid "items" field');
    }

    return {
      total,
      items: items as CreateSaleDto['items'],
    };
  }
}

export default SalesController;