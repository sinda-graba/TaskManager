
import axios from 'axios';
import { store } from '../redux/store';

// Création d'une instance Axios
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

// Intercepteur exécuté automatiquement avant chaque requête HTTP
api.interceptors.request.use((config) => {

    // Récupérer le token depuis Redux ou localStorage
    const token =
        store.getState().auth.token || localStorage.getItem('token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    // Retourner la configuration modifiée
    return config;
});

export default api;
