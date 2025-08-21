import mongoose, { Document, Types } from 'mongoose';
export interface IBook extends Document {
    _id: Types.ObjectId;
    title: string;
    description: string;
    publicationYear: number;
    isbn: string;
    price: number;
    authors: Types.ObjectId[];
    category: Types.ObjectId;
}
export declare const Book: mongoose.Model<IBook, {}, {}, {}, mongoose.Document<unknown, {}, IBook, {}, {}> & IBook & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, any>;
