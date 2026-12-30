
import express from 'express';

import {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
} from '../controllers/taskController.js';

import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Toutes les routes nécessitent une authentification
router.use(protect);

// CREATE : Ajouter une tâche
router.post('/', createTask);

// READ : Afficher toutes les tâches
router.get('/', getTasks);

// READ ONE : Afficher une tâche par ID
router.get('/:id', getTaskById);

// UPDATE : Modifier une tâche
router.put('/:id', updateTask);

// DELETE : Supprimer une tâche
router.delete('/:id', deleteTask);

export default router;
