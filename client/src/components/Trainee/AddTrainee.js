import React, { useState } from 'react';
import axios from 'axios';

const AddTrainee = ({ onAdd }) => {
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

    const handleChange = (e) => {
        const { name, value } = e.target;
        setTrainee({ ...trainee, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/api/trainees', {
                first_name: { en: trainee.first_name_en, am: trainee.first_name_am },
                middle_name: { en: trainee.middle_name_en, am: trainee.middle_name_am },
                last_name: { en: trainee.last_name_en, am: trainee.last_name_am },
                gender: { en: trainee.gender_en, am: trainee.gender_am },
                phone: trainee.phone,
                email: trainee.email,
                national_id: trainee.national_id,
            });
            onAdd(); // Refresh the trainee list after adding
            setTrainee({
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
        } catch (error) {
            console.error('Error adding trainee:', error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" name="first_name_en" value={trainee.first_name_en} onChange={handleChange} placeholder="First Name (EN)" required />
           
            <input type="text" name="middle_name_en" value={trainee.middle_name_en} onChange={handleChange} placeholder="Middle Name (EN)" required />
            <input type="text" name="last_name_en" value={trainee.last_name_en} onChange={handleChange} placeholder="Last Name (EN)" required />
            <input type="text" name="gender_en" value={trainee.gender_en} onChange={handleChange} placeholder="Gender (EN)" required /><br></br>
            <input type="text" name="first_name_am" value={trainee.first_name_am} onChange={handleChange} placeholder="First Name (AM)" required />
            <input type="text" name="middle_name_am" value={trainee.middle_name_am} onChange={handleChange} placeholder="Middle Name (AM)" required />
            <input type="text" name="last_name_am" value={trainee.last_name_am} onChange={handleChange} placeholder="Last Name (AM)" required />
            <input type="text" name="gender_am" value={trainee.gender_am} onChange={handleChange} placeholder="Gender (AM)" required /><br></br>
            <input type="text" name="phone" value={trainee.phone} onChange={handleChange} placeholder="Phone" required />
            <input type="email" name="email" value={trainee.email} onChange={handleChange} placeholder="Email" required />
            <input type="text" name="national_id" value={trainee.national_id} onChange={handleChange} placeholder="National ID" required />
            <button type="submit">Add Trainee</button>
        </form>
    );
};

export default AddTrainee;
