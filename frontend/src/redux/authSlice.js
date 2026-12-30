
import { createSlice } from '@reduxjs/toolkit';

// ======================================
// Récupérer les données sauvegardées
// ======================================

const savedUser = localStorage.getItem('user');

let user = null;

if (savedUser && savedUser !== 'undefined') {
    try {
        user = JSON.parse(savedUser);
    } catch (error) {
        console.log('Erreur de lecture utilisateur :', error);

        localStorage.removeItem('user');
        localStorage.removeItem('token');
    }
}

// État initial
const initialState = {
    user: user,
    token: localStorage.getItem('token') || null
};

// ======================================
// Création du Slice Auth
// ======================================

export const authSlice = createSlice({
    name: 'auth',
    initialState,

    reducers: {

        // Connexion réussie
        loginSuccess: (state, action) => {
            const data = action.payload;

            // Accepter les deux formats :
            // { token, user: {...} }
            // ou { token, _id, name, email, role }
            const userData = data.user || {
                _id: data._id,
                name: data.name,
                email: data.email,
                role: data.role
            };

            state.token = data.token;
            state.user = userData;

            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(userData));
        },

        // Déconnexion
        logout: (state) => {
            state.token = null;
            state.user = null;

            localStorage.removeItem('token');
            localStorage.removeItem('user');
        }
    }
});

export const { loginSuccess, logout } = authSlice.actions;

export default authSlice.reducer;
