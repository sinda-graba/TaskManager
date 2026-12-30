
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    categories: [],
    loading: false,
    error: null
};

export const categorySlice = createSlice({
    name: 'category',
    initialState,

    reducers: {
        // Récupérer toutes les catégories
        setCategories: (state, action) => {
            state.categories = action.payload;
        },

        // Ajouter une catégorie
        addCategory: (state, action) => {
            state.categories.push(action.payload);
        },

        // Modifier une catégorie
        updateCategory: (state, action) => {
            const index = state.categories.findIndex(
                (category) => category._id === action.payload._id
            );

            if (index !== -1) {
                state.categories[index] = action.payload;
            }
        },

        // Supprimer une catégorie
        deleteCategory: (state, action) => {
            state.categories = state.categories.filter(
                (category) => category._id !== action.payload
            );
        },

        // Gérer le chargement
        setLoading: (state, action) => {
            state.loading = action.payload;
        },

        // Gérer les erreurs
        setCategoryError: (state, action) => {
            state.error = action.payload;
        }
    }
});

export const {
    setCategories,
    addCategory,
    updateCategory,
    deleteCategory,
    setLoading,
    setCategoryError
} = categorySlice.actions;

export default categorySlice.reducer;
