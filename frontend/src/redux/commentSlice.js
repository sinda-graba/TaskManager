
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    commentsByTask: {},
    loading: false,
    error: null
};

const commentSlice = createSlice({
    name: 'comment',
    initialState,

    reducers: {
        // Charger les commentaires d'une tâche
        setComments: (state, action) => {
            const { taskId, comments } = action.payload;
            state.commentsByTask[taskId] = comments;
        },

        // Ajouter un commentaire
        addComment: (state, action) => {
            const { taskId, comment } = action.payload;

            if (!state.commentsByTask[taskId]) {
                state.commentsByTask[taskId] = [];
            }

            state.commentsByTask[taskId].unshift(comment);
        },

        // Modifier un commentaire
        updateComment: (state, action) => {
            const { taskId, comment } = action.payload;

            const comments = state.commentsByTask[taskId] || [];

            const index = comments.findIndex(
                (item) => item._id === comment._id
            );

            if (index !== -1) {
                comments[index] = {
                    ...comments[index],
                    ...comment
                };
            }
        },

        // Supprimer un commentaire
        deleteComment: (state, action) => {
            const { taskId, commentId } = action.payload;

            if (state.commentsByTask[taskId]) {
                state.commentsByTask[taskId] =
                    state.commentsByTask[taskId].filter(
                        (comment) => comment._id !== commentId
                    );
            }
        },

        setLoading: (state, action) => {
            state.loading = action.payload;
        },

        setCommentError: (state, action) => {
            state.error = action.payload;
        }
    }
});

export const {
    setComments,
    addComment,
    updateComment,
    deleteComment,
    setLoading,
    setCommentError
} = commentSlice.actions;

export default commentSlice.reducer;
