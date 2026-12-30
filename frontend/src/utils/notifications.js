import { toast } from 'react-toastify';

// Notification de succès
export const showSuccess = (message) => {
    toast.success(message);
};

// Notification d'erreur
export const showError = (message) => {
    toast.error(message);
};

// Notification d'information
export const showInfo = (message) => {
    toast.info(message);
};

// Notification d'avertissement
export const showWarning = (message) => {
    toast.warning(message);
};