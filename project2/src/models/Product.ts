import mongoose, {Document, Schema} from 'mongoose';
import {IProduct} from "../types/index.js";

export interface IProductDocument extends IProduct, Document{}

const productSchema = new Schema<IProductDocument>({
    name: {type: String, required: true, trim: true},
    description: {type: String, required: true},
    price: {type:Number, required: true, min: 0},
    category: {type: Schema.Types.ObjectId, ref: 'Category', required: true},
    stock: {type: Number, required: true, min: 0, default: 0},
    images: [{type: String, required: true}],
    specifications: {type: Map, of: String, default: {}},
    reviews: [{type: Schema.Types.ObjectId, ref: 'Review'}],
    averageRating: {type: Number, default: 0, min:0, max: 5},
    isActive: {type: Boolean, default: true},
}, {
    timestamps: true
});

productSchema.index({name: 'text', description: 'text'});
productSchema.index({category: 1, price: 1});

export const Product = mongoose.model<IProductDocument>('Product', productSchema);