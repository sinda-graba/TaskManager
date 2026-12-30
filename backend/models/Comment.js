
import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema(
    {
        content: {
            type: String,
            required: [true, 'Le contenu du commentaire est obligatoire'],
            trim: true,
            maxlength: [
                500,
                'Le commentaire ne peut pas dépasser 500 caractères'
            ]
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'Le commentaire doit avoir un auteur']
        },

        task: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Task',
            required: [true, 'Le commentaire doit être associé à une tâche']
        }
    },
    { timestamps: true }
);

const Comment = mongoose.model('Comment', commentSchema);

export default Comment;
