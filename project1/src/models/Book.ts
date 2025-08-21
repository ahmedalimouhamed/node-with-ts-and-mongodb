import mongoose, {Document, Schema, Types} from 'mongoose';

export interface IBook extends Document{
    _id: Types.ObjectId;
    title: string;
    description: string;
    publicationYear: number;
    isbn: string;
    price: number;
    authors: Types.ObjectId[];
    category: Types.ObjectId;
}

const bookSchema = new Schema<IBook>({
    title: {type: String, required: true, trim: true},
    description: {type: String, required: true},
    publicationYear: {type: Number, required: true, min: 1000, max: new Date().getFullYear()},
    isbn: {type: String, required: true, unique: true},
    price: {type: Number, required: true, min: 0},
    authors: [{type: Schema.Types.ObjectId, ref: 'Author', required: true}],
    category: {type: Schema.Types.ObjectId, ref: 'Category', required: true}
}, {
    timestamps: true
})

bookSchema.post('save', async function(doc){
    try{
        const Author = mongoose.model('Author');
        await Author.updateMany(
            {_id: {$in: doc.authors}},
            {$addToSet: {books: doc._id}}
        );
    } catch (error) {
        console.error('Error adding book to authors:', error);
    }
})

bookSchema.post('findOneAndUpdate', async function(doc) {
    const update = this.getUpdate() as { $set?: any };
    const updateObj = update?.$set || update;
    
    
    if (doc && updateObj?.authors) {
        try {
            const Author = mongoose.model('Author');
            const previousAuthors = doc.authors || [];
            const newAuthors = updateObj.authors || [];

            // Remove book from previous authors
            if (previousAuthors.length > 0) {
                await Author.updateMany(
                    { _id: { $in: previousAuthors } },
                    { $pull: { books: doc._id } }
                );
            }

            // Add book to new authors
            if (newAuthors.length > 0) {
                await Author.updateMany(
                    { _id: { $in: newAuthors } },
                    { $addToSet: { books: doc._id } }
                );
            }
        } catch (error) {
            console.error('Error updating authors:', error);
        }
    }
});

export const Book = mongoose.model<IBook>('Book', bookSchema);