
import mongoose from 'mongoose';

const tagSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Le nom du tag est obligatoire"],
            trim: true,
            lowercase: true,
            maxlength: [
                30,
                "Le nom du tag ne peut pas dépasser 30 caractères"
            ]
        },

        color: {
            type: String,
            default: '#2ecc71',
            match: [
                /^#[0-9A-Fa-f]{6}$/,
                "La couleur doit être au format hexadécimal (#RRGGBB)"
            ]
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, "Le tag doit appartenir à un utilisateur"]
        }
    },
    { timestamps: true }
);

// Éviter les doublons de tags pour un même utilisateur
tagSchema.index({ name: 1, user: 1 }, { unique: true });

const Tag = mongoose.model('Tag', tagSchema);

export default Tag;
