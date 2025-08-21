import mongoose, {Document, Schema, Types} from 'mongoose';

export interface IAuthor extends Document{
    _id: Types.ObjectId;
    name: string;
    bio: string;
    books: Types.ObjectId[];
}

const authorSchema = new Schema<IAuthor>({
    name: { type: String, required: true, trim: true},
    bio: {type: String, required: true},
    books: [{type: Schema.Types.ObjectId, ref: 'Book'}]
}, {
    timestamps: true
});

authorSchema.pre('findOneAndDelete', async function(next) {
    try{
        const authorId = this.getQuery()._id;
        const Book = mongoose.model('Book');

        await Book.updateMany(
            {authors: authorId},
            {$pull: {authors: authorId}}
        );
        next();
    } catch (error) {
        console.error('Error removing author from books:', error);
        next(error as Error);
    }
});

export const Author = mongoose.model<IAuthor>('Author', authorSchema);