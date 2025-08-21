import { Types } from 'mongoose';
export interface IProduct {
    name: string;
    description: string;
    price: number;
    category: Types.ObjectId;
    stock: number;
    images: string[];
    specifications: Record<string, string>;
    reviews: Types.ObjectId[];
    averageRating: number;
    isActive: boolean;
}
