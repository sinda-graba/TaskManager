
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import connectDB from './config/db.js';

import authRoutes from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import tagRoutes from './routes/tagRoutes.js';
import commentRoutes from './routes/commentRoutes.js';
import userRoutes from './routes/userRoutes.js';

dotenv.config();

const app = express();

// Configuration CORS
const allowedOrigins = (
    process.env.CORS_ORIGINS || 'http://localhost:5173'
).split(',').map(origin => origin.trim());

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    }
}));

app.use(express.json());

// Connexion MongoDB
connectDB();

// Route d'accueil
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'TaskManager API is running!'
    });
});

// Route de vérification pour Render
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'TaskManager API is healthy!'
    });
});

// Routes API
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/tags', tagRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/users', userRoutes);

// Démarrage serveur
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
