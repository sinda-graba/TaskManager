
import User from '../models/User.js';

// 1. Récupérer tous les utilisateurs
export const getUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');

        res.status(200).json({
            count: users.length,
            users
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 2. Récupérer un utilisateur par ID
export const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
            .select('-password');

        if (!user) {
            return res.status(404).json({
                message: 'Utilisateur introuvable'
            });
        }

        res.status(200).json({ user });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 3. Modifier le rôle d'un utilisateur
export const updateUserRole = async (req, res) => {
    try {
        const { role } = req.body;

        if (!['user', 'admin'].includes(role)) {
            return res.status(400).json({
                message: 'Le rôle doit être user ou admin'
            });
        }

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: 'Utilisateur introuvable'
            });
        }

        user.role = role;

        await user.save();

        res.status(200).json({
            message: 'Rôle modifié avec succès',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 4. Supprimer un utilisateur
export const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: 'Utilisateur introuvable'
            });
        }

        // Empêcher l'administrateur de supprimer son propre compte
        if (user._id.toString() === req.user._id.toString()) {
            return res.status(400).json({
                message: 'Vous ne pouvez pas supprimer votre propre compte'
            });
        }

        await user.deleteOne();

        res.status(200).json({
            message: 'Utilisateur supprimé avec succès'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
