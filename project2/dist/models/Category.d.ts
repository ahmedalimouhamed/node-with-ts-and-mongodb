import mongoose, { Document } from 'mongoose';
import { ICategory } from "../types/index.js";
export interface ICategoryDocument extends ICategory, Document {
}
export declare const Category: mongoose.Model<ICategoryDocument, {}, {}, {}, mongoose.Document<unknown, {}, ICategoryDocument, {}, {}> & ICategoryDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
