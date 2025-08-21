import mongoose, { Document } from 'mongoose';
import { ICustomer } from '../types/index.js';
export interface ICustomerDocument extends ICustomer, Document {
}
export declare const Customer: mongoose.Model<ICustomerDocument, {}, {}, {}, mongoose.Document<unknown, {}, ICustomerDocument, {}, {}> & ICustomerDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
