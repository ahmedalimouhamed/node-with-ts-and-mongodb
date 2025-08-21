import dotenv from 'dotenv';
import {Category} from '../models/Category.js';
import {Product} from '../models/Product.js';
import {Customer} from '../models/Customer.js';
import {Review} from '../models/Review.js';
import connectDB from '../config/database.js';
import {Types} from 'mongoose';

dotenv.config();

const seeddata = async(): Promise<void> => {
    try{

        await connectDB();

        await Category.deleteMany({});
        await Product.deleteMany({});
        await Customer.deleteMany({});

        await Category.insertMany([
            {name: 'Electronics', description: 'electronics'},
            {name: 'Clothing', description: 'clothing'},
            {name: 'Books', description: 'books'},
            {name: 'Home & Garden', description: 'home-garden'},
            {name: 'Sports & Outdoors', description: 'sports-outdoors'},
            {name: 'Beauty & Personal Care', description: 'beauty-personal-care'},
            {name: 'Health & Wellness', description: 'health-wellness'},
            {name: 'Toys & Games', description: 'toys-games'},
            {name: 'Food & Beverages', description: 'food-beverages'},
            {name: 'Automotive', description: 'automotive'}
        ]);

        await Product.insertMany([
            {
                name: 'Product 1',
                description: 'Product 1 description',
                price: 100,
                stock: 10,
                isActive: true,
                category: (await Category.findOne({name: 'Electronics'}))?._id as Types.ObjectId,
                images: ['https://via.placeholder.com/150', 'https://via.placeholder.com/150'],
                specifications: {
                    "Ecran": "1080p",
                    "Camera": "1080p",
                    "Stockage": "128GB",
                    "Processeur": "Intel Core i7",
                    "RAM": "8GB"
                }
            }, 

            {
                name: 'Product 2',
                description: 'Product 2 description',
                price: 200,
                stock: 20,
                isActive: true,
                category: (await Category.findOne({name: 'Electronics'}))?._id as Types.ObjectId,
                images: ['https://via.placeholder.com/150', 'https://via.placeholder.com/150'],
                specifications: {
                    "Ecran": "1080p",
                    "Camera": "1080p",
                    "Stockage": "128GB",
                    "Processeur": "Intel Core i7",
                    "RAM": "8GB"
                }
            },

            {
                name: 'Product 3',
                description: 'Product 3 description',
                price: 300,
                stock: 30,
                isActive: true,
                category: (await Category.findOne({name: 'Electronics'}))?._id as Types.ObjectId,
                images: ['https://via.placeholder.com/150', 'https://via.placeholder.com/150'],
                specifications: {
                    "Ecran": "1080p",
                    "Camera": "1080p",
                    "Stockage": "128GB",
                    "Processeur": "Intel Core i7",
                    "RAM": "8GB"
                }
            }
        ]);

        await Customer.insertMany([
            {
                firstName: 'John',
                lastName: 'Doe',
                email: 'john.doe@example.com',
                phone: '1234567890',  // Added phone number
                addresses: [{
                    street: '123 Main St',
                    city: 'Anytown',
                    state: 'CA',
                    zipCode: '12345',
                    country: 'USA'
                }],
                wishlist: [(await Product.findOne({name: 'Product 1'}))?._id as Types.ObjectId]
            },
            {
                firstName: 'Jane',
                lastName: 'Doe',
                email: 'jane.doe@example.com',
                phone: '2345678901',  // Added phone number
                addresses: [{
                    street: '456 Elm St',
                    city: 'Othertown',
                    state: 'NY',
                    zipCode: '67890',
                    country: 'USA'
                }],
                wishlist: [(await Product.findOne({name: 'Product 2'}))?._id as Types.ObjectId]
            },
            {
                firstName: 'Bob',
                lastName: 'Smith',
                email: 'bob.smith@example.com',
                phone: '3456789012',  // Added phone number
                addresses: [{
                    street: '789 Oak St',
                    city: 'Othertown',
                    state: 'CA',
                    zipCode: '12345',
                    country: 'USA'
                }],
                wishlist: [(await Product.findOne({name: 'Product 3'}))?._id as Types.ObjectId]
            }
        ]);

        await Review.insertMany([
            {
                product: (await Product.findOne({name: 'Product 1'}))?._id as Types.ObjectId,
                customer: (await Customer.findOne({firstName: 'John'}))?._id as Types.ObjectId,
                rating: 5,
                comment: 'Product 1 is great'
            },
            {
                product: (await Product.findOne({name: 'Product 2'}))?._id as Types.ObjectId,
                customer: (await Customer.findOne({firstName: 'Jane'}))?._id as Types.ObjectId,
                rating: 4,
                comment: 'Product 2 is good'
            },
            {
                product: (await Product.findOne({name: 'Product 3'}))?._id as Types.ObjectId,
                customer: (await Customer.findOne({firstName: 'Bob'}))?._id as Types.ObjectId,
                rating: 3,
                comment: 'Product 3 is average'
            }
        ])

        console.log('Data seeded successfully');
        console.log(`${Product.length} products seeded`);
        console.log(`${Customer.length} customers seeded`);
        console.log(`${Review.length} reviews seeded`);


    }catch(error){
        console.log(error);
        process.exit(1);
    }
}

seeddata();