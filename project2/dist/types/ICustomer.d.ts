import { Types } from 'mongoose';
import { IAddress } from './IAdddress.js';
export interface ICustomer {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    addresses: IAddress[];
    orders: Types.ObjectId[];
    wishlist: Types.ObjectId[];
}
