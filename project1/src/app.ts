import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/database.js'; 
import authorRoutes from './routes/authorRoutes.js';
import bookRoutes from './routes/bookRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import { Request, Response, NextFunction } from 'express';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', authorRoutes);
app.use('/api', bookRoutes);
app.use('/api', categoryRoutes);

app.get('/health', (req: Request, res: Response) => {
    res.json({status: 'OK', timestamp: new Date().toISOString()});
});

app.use((req: Request, res: Response) => {
    res.status(404).json({message: 'Route not found'});
});


app.use((error: any, req: Request, res: Response, next: NextFunction) => {
    console.error('Error:', error);
    res.status(500).json({message: 'Internal server error'});
});

const startServer = async(): Promise<void> => {
    try{
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Serveur démarré sur port ${PORT}`);
            console.log(`Healtch check : http://localhost:${PORT}/health`)
        })
    }catch(error){
        console.error('Erreur lors du démarrage du serveur:', error);
        process.exit(1);
    }
}
startServer();