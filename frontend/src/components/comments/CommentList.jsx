
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import api from '../../services/api';

import {
    setComments,
    setLoading,
    setCommentError,
    deleteComment
} from '../../redux/commentSlice';

import {
    showSuccess,
    showError
} from '../../utils/notifications';

import { confirmDelete } from '../../utils/confirmDelete';

import CommentForm from './CommentForm';

function CommentList({ taskId }) {
    const dispatch = useDispatch();

    const comments = useSelector(
        (state) => state.comment.commentsByTask[taskId] || []
    );

    const { loading, error } = useSelector(
        (state) => state.comment
    );

    const currentUser = useSelector(
        (state) => state.auth.user
    );

    const [editingComment, setEditingComment] = useState(null);

    // Charger les commentaires de la tâche
    useEffect(() => {
        const fetchComments = async () => {
            try {
                dispatch(setLoading(true));

                const response = await api.get(
                    `/comments/task/${taskId}`
                );

                dispatch(
                    setComments({
                        taskId,
                        comments: response.data.comments
                    })
                );

                dispatch(setCommentError(null));

            } catch (error) {
                console.error(error.response?.data || error);

                const message =
                    error.response?.data?.message ||
                    'Erreur lors du chargement des commentaires.';

                dispatch(setCommentError(message));
                showError(message);

            } finally {
                dispatch(setLoading(false));
            }
        };

        if (taskId) {
            fetchComments();
        }
    }, [taskId, dispatch]);

    // Sélectionner un commentaire à modifier
    const handleEditComment = (comment) => {
        setEditingComment(comment);
    };

    // Supprimer un commentaire
    const handleDeleteComment = async (id) => {
        const commentToDelete = comments.find(
            (item) => item._id === id
        );

        if (!commentToDelete) return;

        const confirmed = await confirmDelete(
            'ce commentaire'
        );

        if (!confirmed) return;

        try {
            await api.delete(`/comments/${id}`);

            dispatch(
                deleteComment({
                    taskId,
                    commentId: id
                })
            );

            if (editingComment?._id === id) {
                setEditingComment(null);
            }

            showSuccess('Commentaire supprimé avec succès !');

        } catch (error) {
            console.error(error.response?.data || error);

            showError(
                error.response?.data?.message ||
                'Erreur lors de la suppression.'
            );
        }
    };

    // Formater la date du commentaire
    const formatDate = (date) => {
        if (!date) return '';

        return new Date(date).toLocaleString('fr-FR', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <section className="comments-list-container">

            {/* En-tête */}
            <div className="comments-list-header">
                <div>
                    <h4>Commentaires</h4>
                    <p>
                        Échangez autour de cette tâche.
                    </p>
                </div>

                <span className="comments-count">
                    {comments.length} commentaire(s)
                </span>
            </div>

            {/* Formulaire de modification */}
            {editingComment && (
                <CommentForm
                    taskId={taskId}
                    comment={editingComment}
                    onCancel={() => setEditingComment(null)}
                />
            )}

            {/* Chargement */}
            {loading && (
                <div className="comments-state">
                    <span className="comments-loading-icon">◌</span>
                    Chargement des commentaires...
                </div>
            )}

            {/* Erreur */}
            {error && (
                <div className="comments-state comments-error">
                    <span>⚠</span>
                    {error}
                </div>
            )}

            {/* Liste */}
            {!loading && !error && (
                comments.length === 0 ? (
                    <div className="comments-empty">
                        <div className="comments-empty-icon">
                            💬
                        </div>

                        <h4>Aucun commentaire</h4>

                        <p>
                            Soyez le premier à commenter cette tâche.
                        </p>
                    </div>
                ) : (
                    <div className="comments-list">

                        {comments.map((comment) => {
                            const isOwner =
                                currentUser?._id ===
                                (comment.user?._id || comment.user);

                            const isAdmin =
                                currentUser?.role === 'admin';

                            const canManage = isOwner || isAdmin;

                            return (
                                <article
                                    className="comment-card"
                                    key={comment._id}
                                >

                                    <div className="comment-card-header">

                                        <div className="comment-author">
                                            <div className="comment-avatar">
                                                {(comment.user?.name || 'U')
                                                    .charAt(0)
                                                    .toUpperCase()}
                                            </div>

                                            <div className="comment-author-info">
                                                <strong>
                                                    {comment.user?.name ||
                                                        'Utilisateur'}
                                                </strong>

                                                <small>
                                                    {formatDate(
                                                        comment.createdAt
                                                    )}
                                                </small>
                                            </div>
                                        </div>

                                        {canManage && (
                                            <div className="comment-actions">

                                                <button
                                                    type="button"
                                                    className="comment-edit-btn"
                                                    onClick={() =>
                                                        handleEditComment(comment)
                                                    }
                                                    title="Modifier"
                                                >
                                                    ✎
                                                </button>

                                                <button
                                                    type="button"
                                                    className="comment-delete-btn"
                                                    onClick={() =>
                                                        handleDeleteComment(
                                                            comment._id
                                                        )
                                                    }
                                                    title="Supprimer"
                                                >
                                                    ✕
                                                </button>

                                            </div>
                                        )}

                                    </div>

                                    <p className="comment-content">
                                        {comment.content}
                                    </p>

                                </article>
                            );
                        })}

                    </div>
                )
            )}

        </section>
    );
}

export default CommentList;
