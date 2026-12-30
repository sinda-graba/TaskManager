
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import api from '../../services/api';

import {
    setCategories,
    setLoading,
    setCategoryError,
    deleteCategory
} from '../../redux/categorySlice';

import {
    showSuccess,
    showError
} from '../../utils/notifications';

import { confirmDelete } from '../../utils/confirmDelete';

import CategoryForm from './CategoryForm';

function CategoryList() {
    const dispatch = useDispatch();

    // Récupérer les catégories depuis Redux
    const { categories, loading, error } = useSelector(
        (state) => state.category
    );

    // Récupérer l'utilisateur connecté
    const currentUser = useSelector((state) => state.auth.user);
    const isAdmin = currentUser?.role === 'admin';

    // État pour la modification
    const [editingCategory, setEditingCategory] = useState(null);

    // Charger les catégories
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                dispatch(setLoading(true));

                const response = await api.get('/categories');

                dispatch(setCategories(response.data.categories));
                dispatch(setCategoryError(null));

            } catch (error) {
                console.error(error.response?.data || error);

                const message =
                    error.response?.data?.message ||
                    'Erreur lors du chargement des catégories.';

                dispatch(setCategoryError(message));

                showError(message);

            } finally {
                dispatch(setLoading(false));
            }
        };

        fetchCategories();
    }, [dispatch]);

    // Supprimer une catégorie
    const handleDeleteCategory = async (id) => {

        // Récupérer la catégorie concernée
        const categoryToDelete = categories.find(
            (cat) => cat._id === id
        );

        if (!categoryToDelete) return;

        // Confirmation SweetAlert2
        const confirmed = await confirmDelete(
            `la catégorie "${categoryToDelete.name}"`
        );

        if (!confirmed) return;

        try {
            await api.delete(`/categories/${id}`);

            dispatch(deleteCategory(id));

            if (editingCategory?._id === id) {
                setEditingCategory(null);
            }

            // Notification de suppression
            showSuccess('Catégorie supprimée avec succès !');

        } catch (error) {
            console.error(error.response?.data || error);

            showError(
                error.response?.data?.message ||
                'Erreur lors de la suppression.'
            );
        }
    };

    return (
        <section className="category-section">

            {/* En-tête */}
            <div className="category-list-header">
                <div>
                    <h3>
                        {isAdmin
                            ? 'Toutes les catégories'
                            : 'Mes catégories'}
                    </h3>

                    <p>
                        {isAdmin
                            ? 'Consultez les catégories de tous les utilisateurs.'
                            : 'Organisez vos tâches par catégories.'}
                    </p>
                </div>

                <span className="category-count">
                    {categories.length} catégorie(s)
                </span>
            </div>

            {/* Formulaire de modification */}
            {editingCategory && (
                <CategoryForm
                    category={editingCategory}
                    onCancel={() => setEditingCategory(null)}
                />
            )}

            {/* Chargement */}
            {loading && (
                <div className="category-message">
                    Chargement des catégories...
                </div>
            )}

            {/* Erreur */}
            {error && (
                <div className="category-message error-message">
                    {error}
                </div>
            )}

            {/* Liste des catégories */}
            {!loading && !error && (
                categories.length === 0 ? (
                    <div className="category-empty">
                        <span>📁</span>
                        <h4>Aucune catégorie</h4>
                        <p>
                            Commencez par créer votre première catégorie.
                        </p>
                    </div>
                ) : (
                    <div className="category-grid">

                        {categories.map((category) => (
                            <article
                                className="category-card"
                                key={category._id}
                            >

                                <div className="category-card-top">

                                    <div
                                        className="category-color-icon"
                                        style={{
                                            '--category-color':
                                                category.color || '#5035DC'
                                        }}
                                    >
                                        <span />
                                    </div>

                                    <div className="category-card-actions">

                                        <button
                                            type="button"
                                            className="category-edit-btn"
                                            onClick={() =>
                                                setEditingCategory(category)
                                            }
                                            title="Modifier"
                                        >
                                            ✎
                                        </button>

                                        <button
                                            type="button"
                                            className="category-delete-btn"
                                            onClick={() =>
                                                handleDeleteCategory(category._id)
                                            }
                                            title="Supprimer"
                                        >
                                            ✕
                                        </button>

                                    </div>

                                </div>

                                {/* Nom */}
                                <h4>{category.name}</h4>

                                {/* Propriétaire : Admin uniquement */}
                                {isAdmin && (
                                    <div className="item-owner">
                                        <span>👤</span>

                                        <span>
                                            Propriétaire :{' '}
                                            {category.user?.name ||
                                                'Utilisateur inconnu'}
                                        </span>

                                        {category.user?.email && (
                                            <small>
                                                ({category.user.email})
                                            </small>
                                        )}
                                    </div>
                                )}

                                {/* Description */}
                                <p className="category-description">
                                    {category.description ||
                                        'Aucune description'}
                                </p>

                                {/* Couleur */}
                                <div className="category-card-footer">

                                    <span
                                        className="category-color-dot"
                                        style={{
                                            backgroundColor:
                                                category.color || '#5035DC'
                                        }}
                                    />

                                    <span>
                                        {category.color || '#5035DC'}
                                    </span>

                                </div>

                            </article>
                        ))}

                    </div>
                )
            )}

        </section>
    );
}

export default CategoryList;
