import React, { useEffect, useState } from 'react';
import axios from 'axios';
// import AddTrainer from '../components/Trainer/AddTrainer';
// import UpdateTrainer from '../components/Trainer/UpdateTrainer';
// import TrainerList from '../components/Trainer/TrainerList';
import * as Trainers from '../components/Trainer';

const TrainerPage = () => {
    const [trainers, setTrainers] = useState([]);
    const [currentTrainer, setCurrentTrainer] = useState(null);

    useEffect(() => {
        fetchTrainers();
    }, []);

    const fetchTrainers = async () => {
        try {
            const response = await axios.get('/api/trainers');
            setTrainers(response.data);
        } catch (error) {
            console.error('Error fetching trainers:', error);
        }
    };

    const handleAdd = () => {
        fetchTrainers(); // Refetch the trainers after adding
    };

    const handleUpdate = () => {
        fetchTrainers(); // Refetch the trainers after updating
    };

    const handleDelete = () => {
        fetchTrainers(); // Refetch the trainers after deleting
    };

    return (
        <div>
            <h1 align= 'center'>Trainer Management</h1>

<Trainers.AddTrainer onAdd={handleAdd} />
            {currentTrainer && (
                <Trainers.UpdateTrainer 
                    currentTrainer={currentTrainer} 
                    onUpdate={handleUpdate} 
                    setCurrentTrainer={setCurrentTrainer} 
                />
            )}
            <Trainers.TrainerList 
                trainers={trainers} 
                onEditClick={setCurrentTrainer} 
                onDelete={handleDelete} 
            />
        </div>
    );
};

export default TrainerPage;
