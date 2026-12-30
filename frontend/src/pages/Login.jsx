
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setLoading(true);

        try {
            const response = await api.post('/auth/login', {
                email: email.trim(),
                password
            });

            // Enregistrer l'utilisateur et le token dans Redux
            dispatch(loginSuccess(response.data));

            navigate('/dashboard');

        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Email ou mot de passe incorrect.'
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
                    <h1>Bon retour !</h1>
                    <p>
                        Connectez-vous pour gérer vos tâches.
                    </p>
                </div>

                {/* Formulaire */}
                <form className="auth-form" onSubmit={handleSubmit}>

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
                            placeholder="Entrez votre mot de passe"
                            autoComplete="current-password"
                            required
                        />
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
                            ? 'Connexion en cours...'
                            : 'Se connecter →'}
                    </button>

                </form>

                {/* Lien inscription */}
                <div className="auth-footer">
                    Vous n'avez pas encore de compte ?
                    <Link to="/register">Créer un compte</Link>
                </div>

            </div>

            <p className="auth-bottom-text">
                TaskManager · Organisez votre travail simplement.
            </p>

        </div>
    );
}

export default Login;
