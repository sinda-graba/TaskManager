
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import api from '../../services/api';

import {
    addComment,
    updateComment
} from '../../redux/commentSlice';

import {
    showSuccess,
    showError
} from '../../utils/notifications';

function CommentForm({ taskId, comment, onCancel }) {
    const dispatch = useDispatch();

    const [content, setContent] = useState('');

    const isEditing = Boolean(comment);

    // Préremplir le formulaire en modification
    useEffect(() => {
        if (comment) {
            setContent(comment.content || '');
        } else {
            setContent('');
        }
    }, [comment]);

    // Ajouter ou modifier un commentaire
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!content.trim()) {
            showError('Le commentaire ne peut pas être vide.');
            return;
        }

        try {
            if (isEditing) {
                const response = await api.put(
                    `/comments/${comment._id}`,
                    { content: content.trim() }
                );

                dispatch(
                    updateComment({
                        taskId,
                        comment: response.data.comment
                    })
                );

                showSuccess('Commentaire modifié avec succès !');

                if (onCancel) onCancel();

            } else {
                const response = await api.post(
                    `/comments/task/${taskId}`,
                    { content: content.trim() }
                );

                dispatch(
                    addComment({
                        taskId,
                        comment: response.data.comment
                    })
                );

                showSuccess('Commentaire ajouté avec succès !');

                setContent('');
            }

        } catch (error) {
            console.error(error.response?.data || error);

            showError(
                error.response?.data?.message ||
                'Une erreur est survenue.'
            );
        }
    };

    return (
        <div className="comment-form-container">

            <div className="comment-form-heading">
                <div className="comment-form-icon">
                    {isEditing ? '✎' : '💬'}
                </div>

                <div>
                    <h4>
                        {isEditing
                            ? 'Modifier le commentaire'
                            : 'Ajouter un commentaire'}
                    </h4>

                    <p>
                        {isEditing
                            ? 'Modifiez votre message.'
                            : 'Partagez votre avis ou une information.'}
                    </p>
                </div>
            </div>

            <form
                className="comment-form"
                onSubmit={handleSubmit}
            >
                <textarea
                    className="comment-textarea"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Écrire un commentaire..."
                    maxLength={500}
                    required
                />

                <div className="comment-form-footer">
                    <small>
                        {content.length}/500 caractères
                    </small>

                    <div className="comment-form-actions">
                        {isEditing && (
                            <button
                                type="button"
                                className="comment-cancel-btn"
                                onClick={onCancel}
                            >
                                Annuler
                            </button>
                        )}

                        <button
                            type="submit"
                            className="comment-submit-btn"
                        >
                            {isEditing
                                ? 'Enregistrer'
                                : '+ Ajouter'}
                        </button>
                    </div>
                </div>
            </form>

        </div>
    );
}

export default CommentForm;
