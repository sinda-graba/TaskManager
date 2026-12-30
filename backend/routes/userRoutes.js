
import express from 'express';

import {
    getUsers,
    getUserById,
    updateUserRole,
    deleteUser
} from '../controllers/userController.js';

import { protect, admin } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Vérifier que l'utilisateur est connecté
router.use(protect);

// Vérifier que l'utilisateur est administrateur
router.use(admin);

// Récupérer tous les utilisateurs
router.get('/', getUsers);

// Récupérer un utilisateur par ID
router.get('/:id', getUserById);

// Modifier le rôle d'un utilisateur
router.put('/:id/role', updateUserRole);

// Supprimer un utilisateur
router.delete('/:id', deleteUser);

export default router;
