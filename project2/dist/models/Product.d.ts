import mongoose, { Document } from 'mongoose';
import { IProduct } from "../types/index.js";
export interface IProductDocument extends IProduct, Document {
}
export declare const Product: mongoose.Model<IProductDocument, {}, {}, {}, mongoose.Document<unknown, {}, IProductDocument, {}, {}> & IProductDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
