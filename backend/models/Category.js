
import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Le nom de la catégorie est obligatoire'],
            trim: true,
            unique: true,
            maxlength: [
                50,
                'Le nom de la catégorie ne peut pas dépasser 50 caractères'
            ]
        },

        description: {
            type: String,
            trim: true,
            maxlength: [
                200,
                'La description ne peut pas dépasser 200 caractères'
            ]
        },

        color: {
            type: String,
            default: '#3498db',
            match: [
                /^#[0-9A-Fa-f]{6}$/,
                'La couleur doit être au format hexadécimal (#RRGGBB)'
            ]
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'La catégorie doit appartenir à un utilisateur']
        }
    },
    { timestamps: true }
);

const Category = mongoose.model('Category', categorySchema);

export default Category;
