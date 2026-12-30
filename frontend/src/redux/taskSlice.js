
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    tasks: [],
    loading: false,
    error: null
};

export const taskSlice = createSlice({
    name: 'task',
    initialState,

    reducers: {
        // Récupérer toutes les tâches
        setTasks: (state, action) => {
            state.tasks = action.payload;
        },

        // Ajouter une tâche
        addTask: (state, action) => {
            state.tasks.push(action.payload);
        },

        // Modifier une tâche
        updateTask: (state, action) => {
            const index = state.tasks.findIndex(
                (task) => task._id === action.payload._id
            );

            if (index !== -1) {
                state.tasks[index] = action.payload;
            }
        },

        // Supprimer une tâche
        deleteTask: (state, action) => {
            state.tasks = state.tasks.filter(
                (task) => task._id !== action.payload
            );
        },

        // Gérer le chargement
        setLoading: (state, action) => {
            state.loading = action.payload;
        },

        // Gérer les erreurs
        setTaskError: (state, action) => {
            state.error = action.payload;
        }
    }
});

export const {
    setTasks,
    addTask,
    updateTask,
    deleteTask,
    setLoading,
    setTaskError
} = taskSlice.actions;

export default taskSlice.reducer;
