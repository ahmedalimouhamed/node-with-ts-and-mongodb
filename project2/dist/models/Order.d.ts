import mongoose, { Document } from 'mongoose';
import { IOrder } from '../types/index.js';
export interface IOrderDocument extends IOrder, Document {
}
export declare const Order: mongoose.Model<IOrderDocument, {}, {}, {}, mongoose.Document<unknown, {}, IOrderDocument, {}, {}> & IOrderDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
