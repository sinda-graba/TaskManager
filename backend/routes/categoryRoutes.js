
import express from 'express';

import {
    createCategory,
    getCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
} from '../controllers/categoryController.js';

import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Toutes les routes nécessitent une authentification
router.use(protect);

// Créer une catégorie
router.post('/', createCategory);

// Récupérer toutes les catégories
router.get('/', getCategories);

// Récupérer une catégorie par ID
router.get('/:id', getCategoryById);

// Modifier une catégorie
router.put('/:id', updateCategory);

// Supprimer une catégorie
router.delete('/:id', deleteCategory);

export default router;
