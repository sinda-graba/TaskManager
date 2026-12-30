
import Task from '../models/Task.js';

// ======================================
// CREATE : Ajouter une tâche
// ======================================
export const createTask = async (req, res) => {
    try {
        const { title, description, status, priority, dueDate, category, tags } = req.body;

        if (!title) {
            return res.status(400).json({
                message: 'Le titre de la tâche est obligatoire'
            });
        }

        const task = await Task.create({
            title,
            description,
            status,
            priority,
            dueDate,
            category,
            tags,
            user: req.user._id
        });

        res.status(201).json({
            message: 'Tâche créée avec succès',
            task
        });

    } catch (error) {
        res.status(500).json({
            message: 'Erreur lors de la création de la tâche',
            error: error.message
        });
    }
};

// ======================================
// READ : Afficher toutes les tâches
// ======================================
export const getTasks = async (req, res) => {
    try {
        const filter = req.user.role === 'admin'
            ? {}
            : { user: req.user._id };

        const tasks = await Task.find(filter)
            .populate('user', 'name email')
            .populate('category', 'name color')
            .populate('tags', 'name color')
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: tasks.length,
            tasks
        });

    } catch (error) {
        res.status(500).json({
            message: 'Erreur lors de la récupération des tâches',
            error: error.message
        });
    }
};

// ======================================
// READ ONE : Afficher une tâche par ID
// ======================================
export const getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id)
            .populate('user', 'name email')
            .populate('category', 'name color')
            .populate('tags', 'name color');

        if (!task) {
            return res.status(404).json({
                message: 'Tâche introuvable'
            });
        }

        if (
            req.user.role !== 'admin' &&
            task.user._id.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                message: 'Accès interdit à cette tâche'
            });
        }

        res.status(200).json(task);

    } catch (error) {
        res.status(500).json({
            message: 'Erreur lors de la récupération de la tâche',
            error: error.message
        });
    }
};

// ======================================
// UPDATE : Modifier une tâche
// ======================================
export const updateTask = async (req, res) => {
    try {
        let task = await Task.findById(req.params.id);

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
                message: 'Modification non autorisée'
            });
        }

        task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        )
        .populate('user', 'name email')
        .populate('category', 'name color')
        .populate('tags', 'name color');

        res.status(200).json({
            message: 'Tâche modifiée avec succès',
            task
        });

    } catch (error) {
        res.status(500).json({
            message: 'Erreur lors de la modification de la tâche',
            error: error.message
        });
    }
};

// ======================================
// DELETE : Supprimer une tâche
// ======================================
export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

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
                message: 'Suppression non autorisée'
            });
        }

        await task.deleteOne();

        res.status(200).json({
            message: 'Tâche supprimée avec succès'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Erreur lors de la suppression de la tâche',
            error: error.message
        });
    }
};
