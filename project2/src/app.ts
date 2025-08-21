import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import { Response } from 'express';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json({limit: '10mb'}));
app.use(express.urlencoded({extended: true, limit: '10mb'}));

app.get('/health', (res: Response) => {
    res.json({
        status: 'OK', 
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
    });
});

app.get('/api', (res: Response) => {
    res.json({
        message: 'Bienvenue sur l API E-commerce',
        version: '1.0.0',
        endpoints: {
            customers: '/api/customers',
            products: '/api/products',
            orders: '/api/orders',
            categories: '/api/categories',
            reviews: '/api/reviews'
        }
    })
});

app.use((error: any, res: Response) => {
    console.error('Error:', error);
    res.status(500).json({message: 'Internal server error'});
});

const startServer = async(): Promise<void> => {
    try{
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server started on port ${PORT}`);
            console.log(`Health check: http://localhost:${PORT}/health`);
        });
    }catch(error){
        console.error('Error starting server:', error);
        process.exit(1);
    }
};

startServer();


