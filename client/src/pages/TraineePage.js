import React, { useState, useEffect } from 'react';
import axios from 'axios';
//import AddTrainee from '../../AddTrainee';
//import UpdateTrainee from '../../UpdateTrainee';
//import TraineeList from '../../TraineeList';
import AddTrainee from '../components/Trainee/AddTrainee';
import UpdateTrainee from '../components/Trainee/UpdateTrainee';
import TraineeList from '../components/Trainee/TraineeList';

const TraineePage = () => {
    const [trainees, setTrainees] = useState([]);
    const [currentTrainee, setCurrentTrainee] = useState(null);

    const fetchTrainees = async () => {
        try {
            const response = await axios.get('/api/trainees');
            setTrainees(response.data);
        } catch (error) {
            console.error('Error fetching trainees:', error);
        }
    };

    useEffect(() => {
        fetchTrainees();
    }, []);

    const handleAddTrainee = () => {
        fetchTrainees(); // Refresh the trainee list after adding
    };

    const handleUpdateTrainee = () => {
        fetchTrainees(); // Refresh the trainee list after updating
    };

    const handleDeleteTrainee = () => {
        fetchTrainees(); // Refresh the trainee list after deleting
    };

    return (
        <div>
            <h1>Trainee Management</h1>
            <AddTrainee onAdd={handleAddTrainee} />
            {currentTrainee && (
                <UpdateTrainee
                    currentTrainee={currentTrainee}
                    onUpdate={handleUpdateTrainee}
                    setCurrentTrainee={setCurrentTrainee}
                />
            )}
            <TraineeList
                trainees={trainees}
                onEditClick={setCurrentTrainee}
                onDelete={handleDeleteTrainee}
            />
        </div>
    );
};

export default TraineePage;
