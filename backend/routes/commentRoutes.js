
import express from 'express';

import {
    createComment,
    getTaskComments,
    updateComment,
    deleteComment
} from '../controllers/commentController.js';

import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Toutes les routes nécessitent une authentification
router.use(protect);

// Ajouter un commentaire à une tâche
router.post('/task/:taskId', createComment);

// Récupérer les commentaires d'une tâche
router.get('/task/:taskId', getTaskComments);

// Modifier un commentaire
router.put('/:id', updateComment);

// Supprimer un commentaire
router.delete('/:id', deleteComment);

export default router;
