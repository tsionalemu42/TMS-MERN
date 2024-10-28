import React from 'react';
import axios from 'axios';

const DeleteTrainer = ({ trainerId, onDelete }) => {
    const handleDelete = async () => {
        try {
            await axios.delete(`/api/trainers/${trainerId}`);
            onDelete();
        } catch (error) {
            console.error('Error deleting trainer:', error);
        }
    };

    return (
        <button onClick={handleDelete}>
            Delete Trainer
        </button>
    );
};

export default DeleteTrainer;
