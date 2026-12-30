
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import api from '../../services/api';
import { addTask, updateTask } from '../../redux/taskSlice';

import {
    showSuccess,
    showError
} from '../../utils/notifications';

function TaskForm({ task, onCancel }) {
    const dispatch = useDispatch();

    // Récupérer les catégories et les tags depuis Redux
    const categories = useSelector(
        (state) => state.category.categories
    );

    const tags = useSelector(
        (state) => state.tag.tags
    );

    // États du formulaire
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('medium');
    const [status, setStatus] = useState('pending');
    const [category, setCategory] = useState('');
    const [selectedTags, setSelectedTags] = useState([]);
    const [dueDate, setDueDate] = useState('');

    const isEditing = Boolean(task);

    // Préremplir le formulaire en mode modification
    useEffect(() => {
        if (task) {
            setTitle(task.title || '');
            setDescription(task.description || '');
            setPriority(task.priority || 'medium');
            setStatus(task.status || 'pending');

            setCategory(
                task.category?._id || task.category || ''
            );

            setSelectedTags(
                task.tags?.map((tag) =>
                    typeof tag === 'object' ? tag._id : tag
                ) || []
            );

            setDueDate(
                task.dueDate
                    ? new Date(task.dueDate).toISOString().split('T')[0]
                    : ''
            );
        } else {
            setTitle('');
            setDescription('');
            setPriority('medium');
            setStatus('pending');
            setCategory('');
            setSelectedTags([]);
            setDueDate('');
        }
    }, [task]);

    // Gérer la sélection multiple des tags
    const handleTagsChange = (e) => {
        const selectedOptions = Array.from(
            e.target.selectedOptions,
            (option) => option.value
        );

        setSelectedTags(selectedOptions);
    };

    // Ajouter ou modifier une tâche
    const handleSubmit = async (e) => {
        e.preventDefault();

        const taskData = {
            title,
            description,
            priority,
            status,
            category: category || null,
            tags: selectedTags,
            dueDate: dueDate || null
        };

        try {
            if (isEditing) {
                const response = await api.put(
                    `/tasks/${task._id}`,
                    taskData
                );

                dispatch(updateTask(response.data.task));

                // Notification de modification
                showSuccess('Tâche modifiée avec succès !');

                if (onCancel) onCancel();

            } else {
                const response = await api.post('/tasks', taskData);

                dispatch(addTask(response.data.task));

                // Notification de création
                showSuccess('Tâche ajoutée avec succès !');

                // Réinitialiser le formulaire
                setTitle('');
                setDescription('');
                setPriority('medium');
                setStatus('pending');
                setCategory('');
                setSelectedTags([]);
                setDueDate('');
            }

        } catch (error) {
            console.error(error.response?.data || error);

            // Notification d'erreur
            showError(
                error.response?.data?.message ||
                'Une erreur est survenue.'
            );
        }
    };

    return (
        <div className="task-form-container">

            <div className="task-form-heading">
                <div>
                    <h3>
                        {isEditing
                            ? 'Modifier la tâche'
                            : 'Créer une nouvelle tâche'}
                    </h3>

                    <p>
                        Remplissez les informations de votre tâche.
                    </p>
                </div>
            </div>

            <form className="task-form" onSubmit={handleSubmit}>

                {/* Titre */}
                <div className="form-group full-width">
                    <label>Titre de la tâche</label>

                    <input
                        type="text"
                        placeholder="Ex : Préparer le rapport..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>

                {/* Description */}
                <div className="form-group full-width">
                    <label>Description</label>

                    <textarea
                        placeholder="Décrivez votre tâche..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>

                {/* Priorité */}
                <div className="form-group">
                    <label>Priorité</label>

                    <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                    >
                        <option value="low">Basse</option>
                        <option value="medium">Moyenne</option>
                        <option value="high">Haute</option>
                    </select>
                </div>

                {/* Statut */}
                <div className="form-group">
                    <label>Statut</label>

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="pending">En attente</option>
                        <option value="in-progress">En cours</option>
                        <option value="completed">Terminée</option>
                    </select>
                </div>

                {/* Catégorie */}
                <div className="form-group">
                    <label>Catégorie</label>

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">Aucune catégorie</option>

                        {categories.map((cat) => (
                            <option key={cat._id} value={cat._id}>
                                {cat.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Date limite */}
                <div className="form-group">
                    <label>Date limite</label>

                    <input
                        type="date"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                    />
                </div>

                {/* Tags */}
                <div className="form-group full-width">
                    <label>Tags</label>

                    <select
                        multiple
                        className="tags-select"
                        value={selectedTags}
                        onChange={handleTagsChange}
                    >
                        {tags.map((tag) => (
                            <option key={tag._id} value={tag._id}>
                                {tag.name}
                            </option>
                        ))}
                    </select>

                    <small>
                        Maintenez Ctrl (ou Cmd sur Mac) pour sélectionner plusieurs tags.
                    </small>
                </div>

                {/* Boutons */}
                <div className="task-form-actions full-width">

                    <button type="submit" className="btn-primary">
                        {isEditing
                            ? 'Enregistrer les modifications'
                            : '+ Ajouter la tâche'}
                    </button>

                    {isEditing && (
                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={onCancel}
                        >
                            Annuler
                        </button>
                    )}

                </div>

            </form>
        </div>
    );
}

export default TaskForm;
