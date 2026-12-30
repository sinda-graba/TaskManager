
import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Le titre de la tâche est obligatoire'],
            trim: true,
            maxlength: [
                100,
                'Le titre ne peut pas dépasser 100 caractères'
            ]
        },

        description: {
            type: String,
            trim: true,
            maxlength: [
                500,
                'La description ne peut pas dépasser 500 caractères'
            ]
        },

        status: {
            type: String,
            enum: {
                values: ['pending', 'in-progress', 'completed'],
                message: '{VALUE} n’est pas un statut valide'
            },
            default: 'pending'
        },

        priority: {
            type: String,
            enum: {
                values: ['low', 'medium', 'high'],
                message: '{VALUE} n’est pas une priorité valide'
            },
            default: 'medium'
        },

        dueDate: {
            type: Date,
            validate: {
                validator: function (value) {
                    return !value || value >= new Date();
                },
                message: 'La date limite doit être dans le futur'
            }
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'Une tâche doit appartenir à un utilisateur']
        },

        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Category'
        },

        tags: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Tag'
            }
        ]
    },
    { timestamps: true }
);

const Task = mongoose.model('Task', taskSchema);

export default Task;
