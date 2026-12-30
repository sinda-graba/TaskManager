
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    tags: [],
    loading: false,
    error: null
};

export const tagSlice = createSlice({
    name: 'tag',
    initialState,

    reducers: {
        // Récupérer tous les tags
        setTags: (state, action) => {
            state.tags = action.payload;
        },

        // Ajouter un tag
        addTag: (state, action) => {
            state.tags.push(action.payload);
        },

        // Modifier un tag
        updateTag: (state, action) => {
            const index = state.tags.findIndex(
                (tag) => tag._id === action.payload._id
            );

            if (index !== -1) {
                state.tags[index] = action.payload;
            }
        },

        // Supprimer un tag
        deleteTag: (state, action) => {
            state.tags = state.tags.filter(
                (tag) => tag._id !== action.payload
            );
        },

        // Gérer le chargement
        setLoading: (state, action) => {
            state.loading = action.payload;
        },

        // Gérer les erreurs
        setTagError: (state, action) => {
            state.error = action.payload;
        }
    }
});

export const {
    setTags,
    addTag,
    updateTag,
    deleteTag,
    setLoading,
    setTagError
} = tagSlice.actions;

export default tagSlice.reducer;
