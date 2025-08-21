import mongoose, {Document, Schema} from 'mongoose';
import {IOrder, IOrderItem, IAddress, StatusOrder, StatusPayment} from '../types/index.js';

export interface IOrderDocument extends IOrder, Document{}

const orderItemSchema = new Schema<IOrderItem>({
    product: {type: Schema.Types.ObjectId, ref: 'Product', required: true},
    quantity: {type: Number, required: true, min: 1},
    price: {type: Number, required: true, min: 0}
});

const addressSchema = new Schema<IAddress>({
    street: {type: String, required: true},
    city: {type: String, required: true},
    state: {type: String, required: true},
    zipCode: {type: String, required: true},
    country: {type: String, required: true}
});

const orderSchema = new Schema<IOrderDocument>({
    customer: {type: Schema.Types.ObjectId, ref: 'Customer', required: true},
    items: [orderItemSchema],
    totalAmount: {type: Number, required: true, min: 0},
    shippingAddress: addressSchema,
    status: {type: String, enum: StatusOrder, default: StatusOrder.PENDING},
    paymentStatus: {type: String, enum: StatusPayment, default: StatusPayment.PENDING}
}, {
    timestamps: true
});

orderSchema.pre('save', async function(next){
    if(this.isNew){
        try{
            const Product = mongoose.model('Product');

            for(const item of this.items){
                await Product.findByIdAndUpdate(
                    item.product,
                    {$inc: {stock: -item.quantity}}
                )
            };
            next();
        }catch(error: any){
            next(error);
        }
    }else{
        next();
    }
});

orderSchema.post('findOneAndUpdate', async function(doc){
    const update = this.getUpdate() as any;
    if(doc && update.$set?.status === StatusOrder.CANCELLED){
        try{
            const Product = mongoose.model('Product');

            for(const item of doc.items){
                await Product.findByIdAndUpdate(
                    item.product,
                    {$inc: {stock: item.quantity}}
                )
            }
        }catch(error: any){
            console.log(error);
        }
    }
});

orderSchema.index({customer: 1, createdAt: -1});
orderSchema.index({status:1, paymentStatus: 1});

export const Order = mongoose.model<IOrderDocument>('Order', orderSchema);