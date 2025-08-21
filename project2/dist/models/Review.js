import mongoose, { Schema } from 'mongoose';
const reviewSchema = new Schema({
    product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    customer: { type: Schema.Types.ObjectId, ref: 'Customer', required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true }
}, {
    timestamps: true
});
reviewSchema.post('save', async function () {
    try {
        const Review = mongoose.model('Review');
        const Product = mongoose.model('Product');
        const reviews = await Review.find({ product: this.product });
        const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
        await Product.findByIdAndUpdate(this.product, {
            averageRating: Math.round(averageRating * 10) / 10,
            $addToSet: { reviews: this._id }
        });
    }
    catch (error) {
        console.log(error);
    }
});
reviewSchema.index({ product: 1, customer: 1 }, { unique: true });
reviewSchema.index({ product: 1, rating: 1 });
export const Review = mongoose.model('Review', reviewSchema);
//# sourceMappingURL=Review.js.map