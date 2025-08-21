import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
// Middleware
app.use(cors());
app.use(express.json());
//app.use(express.urlencoded({ extended: true }));
const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Serveur démarré sur port ${PORT}`);
            console.log(`Healtch check : http://localhost:${PORT}/health`);
        });
    }
    catch (error) {
        console.error('Erreur lors du démarrage du serveur:', error);
        process.exit(1);
    }
};
startServer();
//# sourceMappingURL=app.js.map