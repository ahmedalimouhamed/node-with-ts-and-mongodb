import { Request, Response } from 'express';
export declare const orderController: {
    createOrder(req: Request, res: Response): Promise<void>;
    getCustomerOrders(req: Request, res: Response): Promise<void>;
    updateOrderStatus(req: Request, res: Response): Promise<void>;
};
