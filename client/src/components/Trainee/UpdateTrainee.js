import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UpdateTrainee = ({ currentTrainee, onUpdate, setCurrentTrainee }) => {
    const [trainee, setTrainee] = useState({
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
            setTrainee(currentTrainee);
        }
    }, [currentTrainee]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name.includes('.')) {
            const [key, subKey] = name.split('.');
            setTrainee((prev) => ({
                ...prev,
                [key]: { ...prev[key], [subKey]: value }
            }));
        } else {
            setTrainee((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.patch(`/api/trainees/${currentTrainee._id}`, trainee);
            onUpdate(currentTrainee._id, trainee); // Refresh the trainee list after updating
            setCurrentTrainee(null); // Clear the current trainee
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
                value={trainee.first_name.en}
                onChange={handleChange}
                required
            />
            <input
                type="text"
                name="first_name.am"
                placeholder="First Name (Amharic)"
                value={trainee.first_name.am}
                onChange={handleChange}
                required
            />
            <input
                type="text"
                name="middle_name.en"
                placeholder="Middle Name (English)"
                value={trainee.middle_name.en}
                onChange={handleChange}
                required
            />
            <input
                type="text"
                name="middle_name.am"
                placeholder="Middle Name (Amharic)"
                value={trainee.middle_name.am}
                onChange={handleChange}
                required
            />
            <input
                type="text"
                name="last_name.en"
                placeholder="Last Name (English)"
                value={trainee.last_name.en}
                onChange={handleChange}
                required
            />
            <input
                type="text"
                name="last_name.am"
                placeholder="Last Name (Amharic)"
                value={trainee.last_name.am}
                onChange={handleChange}
                required
            />
            <input
                type="text"
                name="gender.en"
                placeholder="Gender (English)"
                value={trainee.gender.en}
                onChange={handleChange}
                required
            />
            <input
                type="text"
                name="gender.am"
                placeholder="Gender (Amharic)"
                value={trainee.gender.am}
                onChange={handleChange}
                required
            />
            <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={trainee.phone}
                onChange={handleChange}
                required
            />
            <input
                type="email"
                name="email"
                placeholder="Email"
                value={trainee.email}
                onChange={handleChange}
                required
            />
            <input
                type="text"
                name="national_id"
                placeholder="National ID"
                value={trainee.national_id}
                onChange={handleChange}
                required
            />
            <button type="submit">Update Trainee</button>
        </form>
    );
};

export default UpdateTrainee;
