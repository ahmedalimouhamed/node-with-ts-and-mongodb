import {Request, Response} from 'express';
import {Order} from '../models/Order.js';
import {Customer} from '../models/Customer.js';
import {Product} from '../models/Product.js';


export const orderController = {
    async createOrder(req: Request, res: Response){
        try{
            const {customer: customerId, items, shippingAddress} = req.body;

            const customer = await Customer.findById(customerId);

            if(!customer){
                res.status(404).json({message: 'Customer not found'});
                return;
            }

            let totalAmount = 0;
            const orderItems = [];

            for(const item of items){
                const product = await Product.findById(item.product);

                if(!product){
                    res.status(404).json({message: `Produit ${item.product} non trouvé`});
                    return;
                }

                if(product.stock < item.quantity){
                    res.status(400).json({
                        message: `Stock insuffisant pour le produit ${product.name}`
                    })
                    return;
                }

                if(!product.isActive){
                    res.status(400).json({
                        message: `Le produit ${product.name} n'est plus actif`
                    })
                    return;
                }

                const itemTotal = product.price * item.quantity;
                totalAmount += itemTotal;

                orderItems.push({
                    product: product._id,
                    quantity: item.quantity,
                    price: product.price
                });
            }

            const order = new Order({
                customer: customer._id,
                items: orderItems,
                totalAmount,
                shippingAddress
            });

            await order.save();

            await Customer.findByIdAndUpdate(
                customer._id,
                {$push: {orders: order._id}}
            );

            res.status(201).json({message: 'Commande créée ', order})
        }catch(error: any){
            console.log(error);
            res.status(500).json({message: error.message});
        }
    },

    async getCustomerOrders(req: Request, res: Response): Promise<void>{
        try{
            const {customerId} = req.params;

            const orders = await Order.find({customer:customerId})
                .populate('items.product', 'name images')
                .sort({createdAt: -1});

            res.status(200).json({orders});
        }catch(error: any){
            console.log(error);
            res.status(500).json({message: error.message});
        }
    },

    async updateOrderStatus(req: Request, res: Response): Promise<void>{
        try{
            const {status} = req.body;
            const order = await Order.findByIdAndUpdate(
                req.params.id,
                {status},
                {new: true, runValidators: true}
            );

            if(!order){
                res.status(404).json({message: 'Commande non trouvée'});
                return;
            }

            res.status(200).json({message: 'Statut de commande mis a jour ', order});

        }catch(error: any){
            console.log(error);
            res.status(500).json({message: error.message});
        }
    }
}