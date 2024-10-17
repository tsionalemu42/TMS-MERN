import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UpdateTrainee = ({ currentTrainee, onUpdate, setCurrentTrainee }) => {
    const [traineeData, setTraineeData] = useState({
        first_name: { en: '', am: '' },
        middle_name: { en: '', am: '' },
        last_name: { en: '', am: '' },
        gender: { en: '', am: '' },
        phone: '',
        email: '',
        national_id: ''
    });

    useEffect(() => {
        if (currentTrainee) {
            setTraineeData(currentTrainee);
        }
    }, [currentTrainee]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name.includes('.')) {
            const [key, subKey] = name.split('.');
            setTraineeData((prev) => ({
                ...prev,
                [key]: { ...prev[key], [subKey]: value },
            }));
        } else {
            setTraineeData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.patch(`/api/trainees/${currentTrainee._id}`, traineeData);
            onUpdate(currentTrainee._id, traineeData);
            setCurrentTrainee(null);
        } catch (error) {
            console.error('Error updating trainee:', error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
           <input
                type="text"
                name="first_name.en"
                placeholder="First Name (English)"
                value={traineeData.first_name.en}
                onChange={handleChange}
                required
            />
            <input
                type="text"
                name="first_name.am"
                placeholder="First Name (Amharic)"
                value={traineeData.first_name.am}
                onChange={handleChange}
                required
            />
            <input
                type="text"
                name="middle_name.en"
                placeholder="Middle Name (English)"
                value={traineeData.middle_name.en}
                onChange={handleChange}
                required
            />
            <input
                type="text"
                name="middle_name.am"
                placeholder="Middle Name (Amharic)"
                value={traineeData.middle_name.am}
                onChange={handleChange}
                required
            /><br></br>
            <input
                type="text"
                name="last_name.en"
                placeholder="Last Name (English)"
                value={traineeData.last_name.en}
                onChange={handleChange}
                required
            />
            <input
                type="text"
                name="last_name.am"
                placeholder="Last Name (Amharic)"
                value={traineeData.last_name.am}
                onChange={handleChange}
                required
            />
            <input
                type="text"
                name="gender.en"
                placeholder="Gender (English)"
                value={traineeData.gender.en}
                onChange={handleChange}
                required
            />
            <input
                type="text"
                name="gender.am"
                placeholder="Gender (Amharic)"
                value={traineeData.gender.am}
                onChange={handleChange}
                required
            /><br></br>
            <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={traineeData.phone}
                onChange={handleChange}
                required
            />
            <input
                type="email"
                name="email"
                placeholder="Email"
                value={traineeData.email}
                onChange={handleChange}
                required
            />
            <input
                type="text"
                name="national_id"
                placeholder="National ID"
                value={traineeData.national_id}
                onChange={handleChange}
                required
            />
            <button type="submit">Update Trainee</button>
        </form>
    );
};

export default UpdateTrainee;
