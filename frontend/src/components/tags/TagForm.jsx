
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import api from '../../services/api';

import {
    addTag,
    updateTag
} from '../../redux/tagSlice';

import {
    showSuccess,
    showError
} from '../../utils/notifications';

function TagForm({ tag, onCancel }) {
    const dispatch = useDispatch();

    const [name, setName] = useState('');
    const [color, setColor] = useState('#2ecc71');

    const isEditing = Boolean(tag);

    // Préremplir le formulaire en mode modification
    useEffect(() => {
        if (tag) {
            setName(tag.name || '');
            setColor(tag.color || '#2ecc71');
        } else {
            setName('');
            setColor('#2ecc71');
        }
    }, [tag]);

    // Ajouter ou modifier un tag
    const handleSubmit = async (e) => {
        e.preventDefault();

        const tagData = {
            name: name.trim(),
            color
        };

        try {
            if (isEditing) {
                const response = await api.put(
                    `/tags/${tag._id}`,
                    tagData
                );

                dispatch(updateTag(response.data.tag));

                // Notification de modification
                showSuccess('Tag modifié avec succès !');

                if (onCancel) onCancel();

            } else {
                const response = await api.post(
                    '/tags',
                    tagData
                );

                dispatch(addTag(response.data.tag));

                // Notification de création
                showSuccess('Tag ajouté avec succès !');

                // Réinitialiser le formulaire
                setName('');
                setColor('#2ecc71');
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
        <section className="tag-form-container">

            <div className="tag-form-header">
                <div>
                    <h3>
                        {isEditing
                            ? 'Modifier le tag'
                            : 'Nouveau tag'}
                    </h3>

                    <p>
                        {isEditing
                            ? 'Modifiez les informations de votre tag.'
                            : 'Créez un tag pour identifier vos tâches.'}
                    </p>
                </div>
            </div>

            <form className="tag-form" onSubmit={handleSubmit}>

                {/* Nom du tag */}
                <div className="form-group full-width">
                    <label>Nom du tag</label>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex : Urgent, Important, Projet..."
                        maxLength={30}
                        required
                    />
                </div>

                {/* Couleur */}
                <div className="form-group full-width">
                    <label>Couleur du tag</label>

                    <div className="tag-color-picker">
                        <input
                            type="color"
                            value={color}
                            onChange={(e) => setColor(e.target.value)}
                        />

                        <span>{color.toUpperCase()}</span>
                    </div>
                </div>

                {/* Aperçu du tag */}
                <div className="tag-preview">
                    <span className="tag-preview-label">Aperçu</span>

                    <span
                        className="tag-preview-badge"
                        style={{ '--tag-color': color }}
                    >
                        #
                        {name.trim() || 'Nom du tag'}
                    </span>
                </div>

                {/* Boutons */}
                <div className="tag-form-actions full-width">

                    <button type="submit" className="btn-primary">
                        {isEditing
                            ? 'Enregistrer les modifications'
                            : '+ Ajouter le tag'}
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

        </section>
    );
}

export default TagForm;
