
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import api from '../services/api';

function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setLoading(true);

        try {
            await api.post('/auth/register', {
                name: name.trim(),
                email: email.trim(),
                password
            });

            alert('Compte créé avec succès !');

            navigate('/login');

        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Une erreur est survenue lors de l’inscription.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">

            <div className="auth-card">

                {/* Logo */}
                <div className="auth-logo">
                    <span>✓</span>
                </div>

                {/* Titre */}
                <div className="auth-header">
                    <h1>Créer un compte</h1>
                    <p>
                        Rejoignez TaskManager et organisez vos tâches.
                    </p>
                </div>

                {/* Formulaire */}
                <form className="auth-form" onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label>Nom complet</label>

                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Votre nom complet"
                            autoComplete="name"
                            maxLength={100}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Adresse email</label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="exemple@email.com"
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Mot de passe</label>

                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Choisissez un mot de passe"
                            autoComplete="new-password"
                            minLength={6}
                            required
                        />

                        <small className="auth-hint">
                            Minimum 6 caractères.
                        </small>
                    </div>

                    {/* Erreur */}
                    {error && (
                        <div className="auth-error">
                            <span>⚠</span>
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="auth-submit-btn"
                        disabled={loading}
                    >
                        {loading
                            ? 'Création du compte...'
                            : 'Créer mon compte →'}
                    </button>

                </form>

                {/* Lien connexion */}
                <div className="auth-footer">
                    Vous avez déjà un compte ?
                    <Link to="/login">Se connecter</Link>
                </div>

            </div>

            <p className="auth-bottom-text">
                TaskManager · Organisez votre travail simplement.
            </p>

        </div>
    );
}

export default Register;
