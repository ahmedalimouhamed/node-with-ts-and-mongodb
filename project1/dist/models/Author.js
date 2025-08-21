import mongoose, { Schema } from 'mongoose';
const authorSchema = new Schema({
    name: { type: String, required: true, trim: true },
    bio: { type: String, required: true },
    books: [{ type: Schema.Types.ObjectId, ref: 'Book' }]
}, {
    timestamps: true
});
authorSchema.pre('findOneAndDelete', async function (next) {
    try {
        const authorId = this.getQuery()._id;
        const Book = mongoose.model('Book');
        await Book.updateMany({ authors: authorId }, { $pull: { authors: authorId } });
        next();
    }
    catch (error) {
        console.error('Error removing author from books:', error);
        next(error);
    }
});
export const Author = mongoose.model('Author', authorSchema);
//# sourceMappingURL=Author.js.map