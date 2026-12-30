
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import api from '../../services/api';

import {
    addCategory,
    updateCategory
} from '../../redux/categorySlice';

import {
    showSuccess,
    showError
} from '../../utils/notifications';

function CategoryForm({ category, onCancel }) {
    const dispatch = useDispatch();

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [color, setColor] = useState('#5035DC');

    const isEditing = Boolean(category);

    // Préremplir les champs en modification
    useEffect(() => {
        if (category) {
            setName(category.name || '');
            setDescription(category.description || '');
            setColor(category.color || '#5035DC');
        } else {
            setName('');
            setDescription('');
            setColor('#5035DC');
        }
    }, [category]);

    // Ajouter ou modifier une catégorie
    const handleSubmit = async (e) => {
        e.preventDefault();

        const categoryData = {
            name: name.trim(),
            description: description.trim(),
            color
        };

        try {
            if (isEditing) {
                const response = await api.put(
                    `/categories/${category._id}`,
                    categoryData
                );

                dispatch(updateCategory(response.data.category));

                // Notification de modification
                showSuccess('Catégorie modifiée avec succès !');

                if (onCancel) onCancel();

            } else {
                const response = await api.post(
                    '/categories',
                    categoryData
                );

                dispatch(addCategory(response.data.category));

                // Notification de création
                showSuccess('Catégorie ajoutée avec succès !');

                // Réinitialiser le formulaire
                setName('');
                setDescription('');
                setColor('#5035DC');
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
        <section className="category-form-container">

            <div className="category-form-header">
                <div>
                    <h3>
                        {isEditing
                            ? 'Modifier la catégorie'
                            : 'Nouvelle catégorie'}
                    </h3>

                    <p>
                        {isEditing
                            ? 'Modifiez les informations de votre catégorie.'
                            : 'Créez une catégorie pour organiser vos tâches.'}
                    </p>
                </div>
            </div>

            <form
                className="category-form"
                onSubmit={handleSubmit}
            >

                {/* Nom */}
                <div className="form-group full-width">
                    <label>Nom de la catégorie</label>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex : Travail, Études, Personnel..."
                        maxLength={50}
                        required
                    />
                </div>

                {/* Description */}
                <div className="form-group full-width">
                    <label>Description</label>

                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Décrivez cette catégorie..."
                        maxLength={200}
                    />
                </div>

                {/* Couleur */}
                <div className="form-group full-width">
                    <label>Couleur de la catégorie</label>

                    <div className="category-color-picker">
                        <input
                            type="color"
                            value={color}
                            onChange={(e) => setColor(e.target.value)}
                        />

                        <span>{color.toUpperCase()}</span>
                    </div>
                </div>

                {/* Aperçu */}
                <div className="category-preview">
                    <span className="category-preview-label">
                        Aperçu
                    </span>

                    <span
                        className="category-preview-badge"
                        style={{
                            '--category-color': color
                        }}
                    >
                        <span />
                        {name.trim() || 'Nom de la catégorie'}
                    </span>
                </div>

                {/* Boutons */}
                <div className="category-form-actions full-width">

                    <button
                        type="submit"
                        className="btn-primary"
                    >
                        {isEditing
                            ? 'Enregistrer les modifications'
                            : '+ Ajouter la catégorie'}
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

export default CategoryForm;
