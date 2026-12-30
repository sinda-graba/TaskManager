
import { useSelector } from 'react-redux';

import TaskItem from './TaskItem';

function TaskList({ onEdit, onDelete }) {
    const { tasks, loading, error } = useSelector(
        (state) => state.task
    );

    // Chargement
    if (loading) {
        return (
            <div className="task-list-message">
                <div className="loading-spinner"></div>
                <p>Chargement des tâches...</p>
            </div>
        );
    }

    // Erreur
    if (error) {
        return (
            <div className="task-list-message error-message">
                <span>⚠️</span>
                <p>{error}</p>
            </div>
        );
    }

    // Liste vide
    if (tasks.length === 0) {
        return (
            <div className="task-list-empty">
                <div className="empty-icon">📋</div>
                <h3>Aucune tâche disponible</h3>
                <p>
                    Vous n'avez pas encore créé de tâche.
                    Commencez par ajouter votre première tâche !
                </p>
            </div>
        );
    }

    return (
        <div className="task-list-container">

            {/* En-tête de la liste */}
            <div className="task-list-header">
                <div>
                    <h3>Liste des tâches</h3>
                    <p>Consultez et gérez toutes vos tâches.</p>
                </div>

                <span className="task-count">
                    {tasks.length} tâche{tasks.length > 1 ? 's' : ''}
                </span>
            </div>

            {/* Cartes des tâches */}
            <div className="task-list">
                {tasks.map((task) => (
                    <TaskItem
                        key={task._id}
                        task={task}
                        onEdit={onEdit}
                        onDelete={onDelete}
                    />
                ))}
            </div>

        </div>
    );
}

export default TaskList;
