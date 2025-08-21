import mongoose, {Document, Schema, Types} from 'mongoose';

export interface ICategory extends Document{
    _id: Types.ObjectId;
    name: string;
    description: string;
    books: Types.ObjectId[];
}

const categorySchema = new Schema<ICategory>({
    name: {type: String, required: true, unique: true, trim: true},
    description: {type: String, required: true},
    books: [{type: Schema.Types.ObjectId, ref: 'Book'}]
}, {
    timestamps: true
})

categorySchema.pre('findOneAndDelete', async function(next){
    try{
        const categoryId = this.getQuery()._id;
        const Book = mongoose.model('Book');
        await Book.deleteMany({category: categoryId});
        next();
    }catch(error){
        console.error('Error removing category from books:', error);
        next(error as Error);
    }
});

export const Category = mongoose.model<ICategory>('Category', categorySchema);
