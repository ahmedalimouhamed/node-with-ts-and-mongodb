import { Types } from 'mongoose';
export interface IReview {
    product: Types.ObjectId;
    customer: Types.ObjectId;
    rating: number;
    comment: string;
}
