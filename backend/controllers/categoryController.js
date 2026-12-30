
import Category from '../models/Category.js';

// 1. Créer une catégorie
export const createCategory = async (req, res) => {
    try {
        const { name, description, color } = req.body;

        if (!name) {
            return res.status(400).json({
                message: 'Le nom de la catégorie est obligatoire'
            });
        }

        const category = await Category.create({
            name,
            description,
            color,
            user: req.user._id
        });

        res.status(201).json({
            message: 'Catégorie créée avec succès',
            category
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 2. Récupérer toutes les catégories
export const getCategories = async (req, res) => {
    try {
        let filter = {};

        // Un utilisateur voit uniquement ses catégories
        if (req.user.role !== 'admin') {
            filter.user = req.user._id;
        }

        const categories = await Category.find(filter)
            .populate('user', 'name email');

        res.status(200).json({
            count: categories.length,
            categories
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 3. Récupérer une catégorie par son ID
export const getCategoryById = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id)
            .populate('user', 'name email');

        if (!category) {
            return res.status(404).json({
                message: 'Catégorie introuvable'
            });
        }

        // Vérifier le propriétaire
        if (
            req.user.role !== 'admin' &&
            category.user._id.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                message: 'Accès interdit à cette catégorie'
            });
        }

        res.status(200).json({ category });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 4. Modifier une catégorie
export const updateCategory = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);

        if (!category) {
            return res.status(404).json({
                message: 'Catégorie introuvable'
            });
        }

        if (
            req.user.role !== 'admin' &&
            category.user.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                message: 'Modification non autorisée'
            });
        }

        const { name, description, color } = req.body;

        if (name !== undefined) category.name = name;
        if (description !== undefined) category.description = description;
        if (color !== undefined) category.color = color;

        const updatedCategory = await category.save();

        res.status(200).json({
            message: 'Catégorie modifiée avec succès',
            category: updatedCategory
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 5. Supprimer une catégorie
export const deleteCategory = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);

        if (!category) {
            return res.status(404).json({
                message: 'Catégorie introuvable'
            });
        }

        if (
            req.user.role !== 'admin' &&
            category.user.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                message: 'Suppression non autorisée'
            });
        }

        await category.deleteOne();

        res.status(200).json({
            message: 'Catégorie supprimée avec succès'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
