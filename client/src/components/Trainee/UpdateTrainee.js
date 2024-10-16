import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UpdateTrainee = ({ currentTrainee, onUpdate, setCurrentTrainee }) => {
    const [trainee, setTrainee] = useState({
        first_name_en: '',
        first_name_am: '',
        middle_name_en: '',
        middle_name_am: '',
        last_name_en: '',
        last_name_am: '',
        gender_en: '',
        gender_am: '',
        phone: '',
        email: '',
        national_id: ''
    });

    useEffect(() => {
        if (currentTrainee) {
            setTrainee({
                first_name_en: currentTrainee.first_name.en,
                first_name_am: currentTrainee.first_name.am,
                middle_name_en: currentTrainee.middle_name.en,
                middle_name_am: currentTrainee.middle_name.am,
                last_name_en: currentTrainee.last_name.en,
                last_name_am: currentTrainee.last_name.am,
                gender_en: currentTrainee.gender.en,
                gender_am: currentTrainee.gender.am,
                phone: currentTrainee.phone,
                email: currentTrainee.email,
                national_id: currentTrainee.national_id,
            });
        }
    }, [currentTrainee]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setTrainee({ ...trainee, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`/api/trainees/${currentTrainee._id}`, {
                first_name: { en: trainee.first_name_en, am: trainee.first_name_am },
                middle_name: { en: trainee.middle_name_en, am: trainee.middle_name_am },
                last_name: { en: trainee.last_name_en, am: trainee.last_name_am },
                gender: { en: trainee.gender_en, am: trainee.gender_am },
                phone: trainee.phone,
                email: trainee.email,
                national_id: trainee.national_id,
            });
            onUpdate(); // Refresh the trainee list after updating
            setCurrentTrainee(null); // Clear the current trainee
        } catch (error) {
            console.error('Error updating trainee:', error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            {/* Input fields similar to AddTrainee */}
            <button type="submit">Update Trainee</button>
        </form>
    );
};

export default UpdateTrainee;
