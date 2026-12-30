
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import api from '../../services/api';

import {
    setTags,
    setLoading,
    setTagError,
    deleteTag
} from '../../redux/tagSlice';

import {
    showSuccess,
    showError
} from '../../utils/notifications';

import { confirmDelete } from '../../utils/confirmDelete';

import TagForm from './TagForm';

function TagList() {
    const dispatch = useDispatch();

    const { tags, loading, error } = useSelector(
        (state) => state.tag
    );

    // Récupérer l'utilisateur connecté
    const currentUser = useSelector((state) => state.auth.user);
    const isAdmin = currentUser?.role === 'admin';

    // État pour la modification
    const [editingTag, setEditingTag] = useState(null);

    // Charger les tags
    useEffect(() => {
        const fetchTags = async () => {
            try {
                dispatch(setLoading(true));

                const response = await api.get('/tags');

                dispatch(setTags(response.data.tags));
                dispatch(setTagError(null));

            } catch (error) {
                console.error(error.response?.data || error);

                const message =
                    error.response?.data?.message ||
                    'Erreur lors du chargement des tags.';

                dispatch(setTagError(message));

                showError(message);

            } finally {
                dispatch(setLoading(false));
            }
        };

        fetchTags();
    }, [dispatch]);

    // Supprimer un tag
    const handleDeleteTag = async (id) => {

        // Récupérer le tag concerné
        const tagToDelete = tags.find(
            (item) => item._id === id
        );

        if (!tagToDelete) return;

        // Confirmation SweetAlert2
        const confirmed = await confirmDelete(
            `le tag "${tagToDelete.name}"`
        );

        if (!confirmed) return;

        try {
            await api.delete(`/tags/${id}`);

            dispatch(deleteTag(id));

            if (editingTag?._id === id) {
                setEditingTag(null);
            }

            // Notification de suppression
            showSuccess('Tag supprimé avec succès !');

        } catch (error) {
            console.error(error.response?.data || error);

            showError(
                error.response?.data?.message ||
                'Erreur lors de la suppression.'
            );
        }
    };

    return (
        <section className="tag-section">

            {/* En-tête */}
            <div className="tag-list-header">
                <div>
                    <h3>
                        {isAdmin ? 'Tous les tags' : 'Mes tags'}
                    </h3>

                    <p>
                        Identifiez et retrouvez facilement vos tâches.
                    </p>
                </div>

                <span className="tag-count">
                    {tags.length} tag(s)
                </span>
            </div>

            {/* Formulaire de modification */}
            {editingTag && (
                <TagForm
                    tag={editingTag}
                    onCancel={() => setEditingTag(null)}
                />
            )}

            {/* Chargement */}
            {loading && (
                <div className="tag-message">
                    Chargement des tags...
                </div>
            )}

            {/* Erreur */}
            {error && (
                <div className="tag-message error-message">
                    {error}
                </div>
            )}

            {/* Liste des tags */}
            {!loading && !error && (
                tags.length === 0 ? (
                    <div className="tag-empty">
                        <span>🏷️</span>
                        <h4>Aucun tag disponible</h4>
                        <p>
                            Créez votre premier tag pour organiser vos tâches.
                        </p>
                    </div>
                ) : (
                    <div className="tag-grid">

                        {tags.map((tag) => (
                            <article
                                className="tag-card"
                                key={tag._id}
                            >
                                <div className="tag-card-header">

                                    <span
                                        className="tag-card-icon"
                                        style={{
                                            '--tag-color':
                                                tag.color || '#2ecc71'
                                        }}
                                    >
                                        #
                                    </span>

                                    <div className="tag-card-actions">

                                        <button
                                            type="button"
                                            className="tag-edit-btn"
                                            onClick={() =>
                                                setEditingTag(tag)
                                            }
                                            title="Modifier"
                                        >
                                            ✎
                                        </button>

                                        <button
                                            type="button"
                                            className="tag-delete-btn"
                                            onClick={() =>
                                                handleDeleteTag(tag._id)
                                            }
                                            title="Supprimer"
                                        >
                                            ✕
                                        </button>

                                    </div>

                                </div>

                                {/* Nom du tag */}
                                <h4>{tag.name}</h4>

                                {/* Propriétaire : Admin uniquement */}
                                {isAdmin && (
                                    <div className="item-owner">
                                        <span>👤</span>

                                        <span>
                                            Propriétaire :{' '}
                                            {tag.user?.name ||
                                                'Utilisateur inconnu'}
                                        </span>

                                        {tag.user?.email && (
                                            <small>
                                                ({tag.user.email})
                                            </small>
                                        )}
                                    </div>
                                )}

                                {/* Couleur */}
                                <div className="tag-card-footer">

                                    <span
                                        className="tag-color-dot"
                                        style={{
                                            backgroundColor:
                                                tag.color || '#2ecc71'
                                        }}
                                    />

                                    <span>
                                        {tag.color || '#2ecc71'}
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

export default TagList;
