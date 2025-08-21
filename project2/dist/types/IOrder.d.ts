import { Types } from 'mongoose';
import { IOrderItem } from './IOrderItem.js';
import { IAddress } from './IAdddress.js';
import { StatusOrder } from './enums/StatusOrder.js';
import { StatusPayment } from './enums/StatusPayment.js';
export interface IOrder {
    customer: Types.ObjectId;
    items: IOrderItem[];
    totalAmount: number;
    shippingAddress: IAddress;
    status: StatusOrder;
    paymentStatus: StatusPayment;
}
