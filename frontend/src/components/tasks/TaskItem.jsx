
import { useState } from 'react';
import { useSelector } from 'react-redux';

import CommentForm from '../comments/CommentForm';
import CommentList from '../comments/CommentList';

import { confirmDelete } from '../../utils/confirmDelete';

// Traduction des priorités
const priorityLabels = {
    low: 'Basse',
    medium: 'Moyenne',
    high: 'Haute'
};

// Traduction des statuts
const statusLabels = {
    pending: 'En attente',
    'in-progress': 'En cours',
    completed: 'Terminée'
};

function TaskItem({ task, onEdit, onDelete }) {
    const [showComments, setShowComments] = useState(false);

    // Récupérer le rôle de l'utilisateur connecté
    const currentUser = useSelector((state) => state.auth.user);
    const isAdmin = currentUser?.role === 'admin';

    // Confirmer avant de supprimer une tâche
    const handleDelete = async () => {
        const confirmed = await confirmDelete(
            `la tâche "${task.title}"`
        );

        if (confirmed) {
            onDelete(task._id);
        }
    };

    return (
        <article className="task-card">

            <div className="task-card-header">
                <div className="task-card-title">
                    <h3>{task.title}</h3>
                    <p>{task.description || 'Aucune description'}</p>
                </div>

                <div className="task-card-badges">
                    <span className={`priority-badge priority-${task.priority}`}>
                        {priorityLabels[task.priority] || task.priority}
                    </span>

                    <span className={`status-badge status-${task.status}`}>
                        {statusLabels[task.status] || task.status}
                    </span>
                </div>
            </div>

            {/* Informations du propriétaire : Admin uniquement */}
            {isAdmin && (
                <div className="task-owner">
                    <span>👤</span>
                    <span>
                        Propriétaire : {task.user?.name || 'Utilisateur inconnu'}
                    </span>
                    {task.user?.email && (
                        <small>({task.user.email})</small>
                    )}
                </div>
            )}

            <div className="task-card-info">
                <div className="task-info-item">
                    <span className="task-info-label">Catégorie</span>

                    {task.category ? (
                        <span
                            className="category-badge"
                            style={{
                                '--category-color': task.category.color || '#5035DC'
                            }}
                        >
                            <span className="category-dot"></span>
                            {task.category.name}
                        </span>
                    ) : (
                        <span className="task-info-value">
                            Aucune catégorie
                        </span>
                    )}
                </div>

                <div className="task-info-item">
                    <span className="task-info-label">Date limite</span>

                    <span className="task-info-value">
                        {task.dueDate
                            ? new Date(task.dueDate).toLocaleDateString('fr-FR')
                            : 'Non définie'}
                    </span>
                </div>
            </div>

            <div className="task-tags-section">
                <span className="task-info-label">Étiquettes</span>

                {task.tags?.length > 0 ? (
                    <div className="task-tags">
                        {task.tags.map((tag) => (
                            <span
                                key={tag._id || tag}
                                className="task-tag"
                                style={{
                                    '--tag-color': tag.color || '#2ecc71'
                                }}
                            >
                                <span className="tag-hash">#</span>
                                {tag.name || tag}
                            </span>
                        ))}
                    </div>
                ) : (
                    <span className="task-info-value">Aucun tag</span>
                )}
            </div>

            <div className="task-card-actions">
                <button
                    type="button"
                    className="task-edit-btn"
                    onClick={() => onEdit(task)}
                >
                    ✎ Modifier
                </button>

                <button
                    type="button"
                    className="task-delete-btn"
                    onClick={handleDelete}
                >
                    ✕ Supprimer
                </button>
            </div>

            <div className="task-comments">
                <button
                    type="button"
                    className="comments-toggle"
                    onClick={() => setShowComments(!showComments)}
                >
                    <span className="comments-toggle-title">
                        <span>💬</span>
                        Commentaires
                    </span>

                    <span className="comments-toggle-action">
                        {showComments ? 'Masquer −' : 'Afficher +'}
                    </span>
                </button>

                {showComments && (
                    <div className="comments-content">
                        <CommentForm taskId={task._id} />
                        <CommentList taskId={task._id} />
                    </div>
                )}
            </div>

        </article>
    );
}

export default TaskItem;
