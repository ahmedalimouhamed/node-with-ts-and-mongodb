import { Types } from 'mongoose';
export interface ICategory {
    name: string;
    description: string;
    parentCategory: Types.ObjectId | null;
    products: Types.ObjectId[];
}
