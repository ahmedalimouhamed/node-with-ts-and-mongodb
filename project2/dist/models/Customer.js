import mongoose, { Schema } from 'mongoose';
const addressSchema = new Schema({
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipCode: { type: String, required: true },
    country: { type: String, required: true }
});
const customerSchema = new Schema({
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    addresses: [addressSchema],
    orders: [{ type: Schema.Types.ObjectId, ref: 'Order' }],
    wishlist: [{ type: Schema.Types.ObjectId, ref: 'Product' }]
}, {
    timestamps: true
});
customerSchema.index({ email: 1 });
customerSchema.index({ firstName: 'text', lastName: 'text' });
export const Customer = mongoose.model('Customer', customerSchema);
//# sourceMappingURL=Customer.js.map