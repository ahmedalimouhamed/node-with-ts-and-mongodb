import mongoose, {Document, Schema} from 'mongoose';
import {ICustomer, IAddress} from '../types/index.js';

export interface ICustomerDocument extends ICustomer, Document{}

const addressSchema = new Schema<IAddress>({
    street: {type: String, required: true},
    city: {type: String, required: true},
    state: {type: String, required: true},
    zipCode: {type: String, required: true},
    country: {type: String, required: true}
});

const customerSchema = new Schema<ICustomerDocument>({
    firstName: {type: String, required: true, trim: true},
    lastName: {type: String, required: true, trim: true},
    email: {type: String, required: true, unique: true, lowercase: true, trim: true},
    phone: {type: String, required: true, trim: true},
    addresses: [addressSchema],
    orders: [{type: Schema.Types.ObjectId, ref: 'Order'}],
    wishlist: [{type: Schema.Types.ObjectId, ref: 'Product'}]
}, {
    timestamps: true
});

customerSchema.index({email: 1});
customerSchema.index({firstName: 'text', lastName: 'text'});

export const Customer = mongoose.model<ICustomerDocument>('Customer', customerSchema);

