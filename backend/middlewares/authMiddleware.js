
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Middleware pour protéger les routes
export const protect = async (req, res, next) => {
    try {
        let token;

        // Vérifier la présence du token Bearer
        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith('Bearer ')
        ) {
            token = req.headers.authorization.split(' ')[1];
        }

        // Vérifier si le token existe
        if (!token) {
            return res.status(401).json({
                message: 'Accès refusé : authentification requise'
            });
        }

        // Vérifier la validité du token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Récupérer l'utilisateur sans son mot de passe
        const user = await User.findById(decoded.id).select('-password');

        if (!user) {
            return res.status(401).json({
                message: 'Utilisateur introuvable'
            });
        }

        // Ajouter l'utilisateur à la requête
        req.user = user;

        // Passer au contrôleur suivant
        next();

    } catch (error) {
        return res.status(401).json({
            message: 'Token invalide ou expiré'
        });
    }
};

// Middleware pour vérifier le rôle Admin
export const admin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({
            message: 'Accès réservé aux administrateurs'
        });
    }
};
