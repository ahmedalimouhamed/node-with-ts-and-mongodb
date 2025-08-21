import mongoose, { Document } from 'mongoose';
import { IReview } from '../types/index.js';
export interface IReviewDocument extends IReview, Document {
}
export declare const Review: mongoose.Model<IReviewDocument, {}, {}, {}, mongoose.Document<unknown, {}, IReviewDocument, {}, {}> & IReviewDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
