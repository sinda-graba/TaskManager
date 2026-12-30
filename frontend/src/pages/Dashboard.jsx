
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';

// Redux
import {
    setTasks,
    setLoading,
    setTaskError,
    deleteTask
} from '../redux/taskSlice';

// API
import api from '../services/api';

// Notifications
import {
    showSuccess,
    showError
} from '../utils/notifications';

// Composants
import Sidebar from '../components/Sidebar';

import TaskForm from '../components/tasks/TaskForm';
import TaskList from '../components/tasks/TaskList';

import CategoryForm from '../components/categories/CategoryForm';
import CategoryList from '../components/categories/CategoryList';

import TagForm from '../components/tags/TagForm';
import TagList from '../components/tags/TagList';


function Dashboard() {
    const dispatch = useDispatch();

    const user = useSelector((state) => state.auth.user);
    const { tasks } = useSelector((state) => state.task);

    const [editingTask, setEditingTask] = useState(null);

    // Charger les tâches
    useEffect(() => {
        const fetchTasks = async () => {
            try {
                dispatch(setLoading(true));

                const response = await api.get('/tasks');

                dispatch(setTasks(response.data.tasks));
                dispatch(setTaskError(null));

            } catch (error) {
                console.error(error.response?.data || error);

                const message =
                    error.response?.data?.message ||
                    'Erreur lors du chargement des tâches.';

                dispatch(setTaskError(message));
                showError(message);

            } finally {
                dispatch(setLoading(false));
            }
        };

        fetchTasks();
    }, [dispatch]);

    // Modifier une tâche
    const handleEditTask = (task) => {
        setEditingTask(task);
    };

    // Supprimer une tâche
    // La confirmation est déjà gérée dans TaskItem.jsx
    const handleDeleteTask = async (id) => {
        try {
            await api.delete(`/tasks/${id}`);

            dispatch(deleteTask(id));

            if (editingTask?._id === id) {
                setEditingTask(null);
            }

            showSuccess('Tâche supprimée avec succès !');

        } catch (error) {
            console.error(error.response?.data || error);

            showError(
                error.response?.data?.message ||
                'Erreur lors de la suppression.'
            );
        }
    };

    // Statistiques
    const completedTasks = tasks.filter(
        (task) => task.status === 'completed'
    ).length;

    const pendingTasks = tasks.filter(
        (task) => task.status === 'pending'
    ).length;

    const inProgressTasks = tasks.filter(
        (task) => task.status === 'in-progress'
    ).length;

    return (
        <div className="dashboard-layout">

            {/* SIDEBAR */}
            <Sidebar />

            {/* CONTENU PRINCIPAL */}
            <main className="dashboard-main">

                <header className="dashboard-header">
                    <div>
                        <h1>Tableau de bord</h1>
                        <p>
                            Bonjour {user?.name || 'Utilisateur'} !
                            Voici un aperçu de vos activités.
                        </p>
                    </div>
                </header>

                {/* STATISTIQUES */}
                <section className="statistics-grid">

                    <div className="stat-card">
                        <span className="stat-icon purple">▣</span>
                        <p>Total des tâches</p>
                        <h2>{tasks.length}</h2>
                    </div>

                    <div className="stat-card">
                        <span className="stat-icon green">✓</span>
                        <p>Tâches terminées</p>
                        <h2>{completedTasks}</h2>
                    </div>

                    <div className="stat-card">
                        <span className="stat-icon orange">◷</span>
                        <p>En attente</p>
                        <h2>{pendingTasks}</h2>
                    </div>

                    <div className="stat-card">
                        <span className="stat-icon blue">↻</span>
                        <p>En cours</p>
                        <h2>{inProgressTasks}</h2>
                    </div>

                </section>

                {/* TACHES */}
                <section id="tasks" className="dashboard-section">

                    <div className="section-heading">
                        <h2>Mes tâches</h2>
                        <p>Organisez et suivez vos activités.</p>
                    </div>

                    <div className="dashboard-panel">
                        <TaskForm
                            task={editingTask}
                            onCancel={() => setEditingTask(null)}
                        />
                    </div>

                    <div className="dashboard-panel">
                        <TaskList
                            onEdit={handleEditTask}
                            onDelete={handleDeleteTask}
                        />
                    </div>

                </section>

                {/* CATEGORIES */}
                <section id="categories" className="dashboard-section">

                    <div className="section-heading">
                        <h2>Mes catégories</h2>
                        <p>Organisez vos tâches par catégorie.</p>
                    </div>

                    <div className="dashboard-panel">
                        <CategoryForm />
                        <CategoryList />
                    </div>

                </section>

                {/* TAGS */}
                <section id="tags" className="dashboard-section">

                    <div className="section-heading">
                        <h2>Mes tags</h2>
                        <p>Personnalisez et classez vos tâches.</p>
                    </div>

                    <div className="dashboard-panel">
                        <TagForm />
                        <TagList />
                    </div>

                </section>

                {/* FOOTER */}
                <footer className="dashboard-footer">
                    TaskManager © 2026 — Organisez votre quotidien.
                </footer>

            </main>
        </div>
    );
}

export default Dashboard;
