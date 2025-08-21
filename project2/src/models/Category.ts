import mongoose, {Document, Schema} from 'mongoose';
import {ICategory} from "../types/index.js";
export interface ICategoryDocument extends ICategory, Document{}

const categorySchema = new Schema<ICategoryDocument>({
    name: {type: String, required: true, unique: true, trim: true},
    description: {type: String, required: true},
    parentCategory: {type: Schema.Types.ObjectId, ref: 'Category', default: null},
    products: [{type: Schema.Types.ObjectId, ref: 'Product'}]
}, {
    timestamps: true
});

categorySchema.pre('findOneAndDelete', async function(next){
    try{
        const categoryId = this.getQuery()._id;

        await mongoose.model('Category').updateMany(
            {parentCategory: categoryId},
            {parentCategory: null}
        )

        await mongoose.model('Product').updateMany(
            {category: categoryId},
            {isActive: false}
        )

        next();
    }catch(error: any){
        console.log(error);
        next(error);
    }
});

export const Category = mongoose.model<ICategoryDocument>('Category', categorySchema);