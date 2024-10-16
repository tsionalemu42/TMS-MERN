import React from 'react';
import axios from 'axios';

const DeleteOrganization = ({ organizationId, onDelete }) => {
    const handleDelete = async () => {
        try {
            await axios.delete(`/api/organizations/${organizationId}`);
            onDelete();
        } catch (error) {
            console.error('Error deleting organization:', error);
        }
    };

    return (
        <button onClick={handleDelete}>
            Delete Organization
        </button>
    );
};

export default DeleteOrganization;
