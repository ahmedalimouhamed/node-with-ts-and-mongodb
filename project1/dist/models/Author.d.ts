import mongoose, { Document, Types } from 'mongoose';
export interface IAuthor extends Document {
    _id: Types.ObjectId;
    name: string;
    bio: string;
    books: Types.ObjectId[];
}
export declare const Author: mongoose.Model<IAuthor, {}, {}, {}, mongoose.Document<unknown, {}, IAuthor, {}, {}> & IAuthor & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, any>;
