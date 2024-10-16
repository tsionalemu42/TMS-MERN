import React from 'react';
import axios from 'axios';

const DeleteTrainee = ({ traineeId, onDelete }) => {
    const handleDelete = async () => {
        try {
            await axios.delete(`/api/trainees/${traineeId}`);
            onDelete();
        } catch (error) {
            console.error('Error deleting trainee:', error);
        }
    };

    return (
        <button onClick={handleDelete}>
            Delete Trainee
        </button>
    );
};

export default DeleteTrainee;
