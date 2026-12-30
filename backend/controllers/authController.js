import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Générer un token JWT
const generateToken = (id, role) => {
    return jwt.sign(
        { id, role },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    );
};

// REGISTER : Inscription d'un utilisateur
export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Vérifier les champs obligatoires
        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'Tous les champs sont obligatoires'
            });
        }

        // Vérifier si l'utilisateur existe déjà
        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.status(409).json({
                message: 'Cet email est déjà utilisé'
            });
        }

        // Hasher le mot de passe
        const hashedPassword = await bcrypt.hash(password, 10);

        // Créer le nouvel utilisateur
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        // Retourner les informations et le token
        res.status(201).json({
            message: 'Compte créé avec succès',
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id, user.role)
        });

    } catch (error) {
        res.status(500).json({
            message: 'Erreur lors de l inscription',
            error: error.message
        });
    }
};

// LOGIN : Connexion d'un utilisateur

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Vérifier les champs obligatoires
        if (!email || !password) {
            return res.status(400).json({
                message: 'Email et mot de passe obligatoires'
            });
        }

        // Rechercher l'utilisateur
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: 'Email ou mot de passe incorrect'
            });
        }

        // Comparer les mots de passe
        const passwordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordCorrect) {
            return res.status(401).json({
                message: 'Email ou mot de passe incorrect'
            });
        }

        // Retourner le token
        res.status(200).json({
            message: 'Connexion réussie',
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id, user.role)
        });

    } catch (error) {
        res.status(500).json({
            message: 'Erreur lors de la connexion',
            error: error.message
        });
    }
};
