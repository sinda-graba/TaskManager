import Swal from 'sweetalert2';

// Fonction de confirmation avant suppression
export const confirmDelete = async (itemName) => {
    const result = await Swal.fire({
        title: 'Êtes-vous sûr ?',
        text: `Voulez-vous vraiment supprimer ${itemName} ?`,
        icon: 'warning',

        showCancelButton: true,

        confirmButtonColor: '#6C4AB6',
        cancelButtonColor: '#6B7280',

        confirmButtonText: 'Oui, supprimer',
        cancelButtonText: 'Annuler',

        reverseButtons: true
    });

    return result.isConfirmed;
};