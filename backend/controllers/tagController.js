
import Tag from '../models/Tag.js';

// 1. Créer un tag
export const createTag = async (req, res) => {
    try {
        const { name, color } = req.body;

        if (!name) {
            return res.status(400).json({
                message: 'Le nom du tag est obligatoire'
            });
        }

        // Vérifier si ce tag existe déjà pour cet utilisateur
        const existingTag = await Tag.findOne({
            name: name.trim().toLowerCase(),
            user: req.user._id
        });

        if (existingTag) {
            return res.status(409).json({
                message: 'Ce tag existe déjà'
            });
        }

        const tag = await Tag.create({
            name,
            color,
            user: req.user._id
        });

        res.status(201).json({
            message: 'Tag créé avec succès',
            tag
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 2. Récupérer tous les tags
export const getTags = async (req, res) => {
    try {
        let filter = {};

        if (req.user.role !== 'admin') {
            filter.user = req.user._id;
        }

        const tags = await Tag.find(filter)
            .populate('user', 'name email');

        res.status(200).json({
            count: tags.length,
            tags
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 3. Récupérer un tag par ID
export const getTagById = async (req, res) => {
    try {
        const tag = await Tag.findById(req.params.id)
            .populate('user', 'name email');

        if (!tag) {
            return res.status(404).json({
                message: 'Tag introuvable'
            });
        }

        if (
            req.user.role !== 'admin' &&
            tag.user._id.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                message: 'Accès interdit à ce tag'
            });
        }

        res.status(200).json({ tag });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 4. Modifier un tag
export const updateTag = async (req, res) => {
    try {
        const tag = await Tag.findById(req.params.id);

        if (!tag) {
            return res.status(404).json({
                message: 'Tag introuvable'
            });
        }

        if (
            req.user.role !== 'admin' &&
            tag.user.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                message: 'Modification non autorisée'
            });
        }

        const { name, color } = req.body;

        if (name !== undefined) tag.name = name;
        if (color !== undefined) tag.color = color;

        const updatedTag = await tag.save();

        res.status(200).json({
            message: 'Tag modifié avec succès',
            tag: updatedTag
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 5. Supprimer un tag
export const deleteTag = async (req, res) => {
    try {
        const tag = await Tag.findById(req.params.id);

        if (!tag) {
            return res.status(404).json({
                message: 'Tag introuvable'
            });
        }

        if (
            req.user.role !== 'admin' &&
            tag.user.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                message: 'Suppression non autorisée'
            });
        }

        await tag.deleteOne();

        res.status(200).json({
            message: 'Tag supprimé avec succès'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
