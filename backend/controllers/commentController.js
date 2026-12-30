
import Comment from '../models/Comment.js';
import Task from '../models/Task.js';

// 1. Ajouter un commentaire à une tâche
export const createComment = async (req, res) => {
    try {
        const { content } = req.body;
        const { taskId } = req.params;

        if (!content || !content.trim()) {
            return res.status(400).json({
                message: 'Le contenu du commentaire est obligatoire'
            });
        }

        // Vérifier si la tâche existe
        const task = await Task.findById(taskId);

        if (!task) {
            return res.status(404).json({
                message: 'Tâche introuvable'
            });
        }

        // Vérifier les droits d'accès à la tâche
        if (
            req.user.role !== 'admin' &&
            task.user.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                message: 'Vous ne pouvez pas commenter cette tâche'
            });
        }

        const comment = await Comment.create({
            content,
            user: req.user._id,
            task: taskId
        });

        const populatedComment = await Comment.findById(comment._id)
            .populate('user', 'name email')
            .populate('task', 'title');

        res.status(201).json({
            message: 'Commentaire ajouté avec succès',
            comment: populatedComment
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 2. Récupérer les commentaires d'une tâche
export const getTaskComments = async (req, res) => {
    try {
        const { taskId } = req.params;

        const task = await Task.findById(taskId);

        if (!task) {
            return res.status(404).json({
                message: 'Tâche introuvable'
            });
        }

        if (
            req.user.role !== 'admin' &&
            task.user.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                message: 'Accès interdit aux commentaires de cette tâche'
            });
        }

        const comments = await Comment.find({ task: taskId })
            .populate('user', 'name email')
            .populate('task', 'title')
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: comments.length,
            comments
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 3. Modifier un commentaire
export const updateComment = async (req, res) => {
    try {
        const comment = await Comment.findById(req.params.id);

        if (!comment) {
            return res.status(404).json({
                message: 'Commentaire introuvable'
            });
        }

        // Seul l'auteur ou un administrateur peut modifier
        if (
            req.user.role !== 'admin' &&
            comment.user.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                message: 'Modification non autorisée'
            });
        }

        const { content } = req.body;

        if (!content || !content.trim()) {
            return res.status(400).json({
                message: 'Le contenu du commentaire est obligatoire'
            });
        }

        comment.content = content;

        const updatedComment = await comment.save();

        res.status(200).json({
            message: 'Commentaire modifié avec succès',
            comment: updatedComment
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 4. Supprimer un commentaire
export const deleteComment = async (req, res) => {
    try {
        const comment = await Comment.findById(req.params.id);

        if (!comment) {
            return res.status(404).json({
                message: 'Commentaire introuvable'
            });
        }

        // Seul l'auteur ou un administrateur peut supprimer
        if (
            req.user.role !== 'admin' &&
            comment.user.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                message: 'Suppression non autorisée'
            });
        }

        await comment.deleteOne();

        res.status(200).json({
            message: 'Commentaire supprimé avec succès'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
