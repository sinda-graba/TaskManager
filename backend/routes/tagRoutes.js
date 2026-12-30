
import express from 'express';

import {
    createTag,
    getTags,
    getTagById,
    updateTag,
    deleteTag
} from '../controllers/tagController.js';

import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Toutes les routes nécessitent une authentification
router.use(protect);

// Créer un tag
router.post('/', createTag);

// Récupérer tous les tags
router.get('/', getTags);

// Récupérer un tag par ID
router.get('/:id', getTagById);

// Modifier un tag
router.put('/:id', updateTag);

// Supprimer un tag
router.delete('/:id', deleteTag);

export default router;
