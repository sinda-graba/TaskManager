
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {

    // Vérifier si un utilisateur est connecté
    const token = useSelector((state) => state.auth.token);

    // Si aucun token, redirection vers Login
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // Sinon, autoriser l'accès
    return children;
}

export default ProtectedRoute;
