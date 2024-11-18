// src/components/TrainingCenter/AddTrainingCenter.js
import React, { useState } from 'react';

const AddTrainingCenter = ({ setTrainingCenters }) => {
    const [locationName, setLocationName] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await fetch('/api/trainingCenters', { // Replace with your API endpoint
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ locationName }),
        });
        const newCenter = await response.json();
        setTrainingCenters((prev) => [...prev, newCenter]);
        setLocationName('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                placeholder="Training Center Location"
                required
            />
            <button type="submit">Add Training Center</button>
        </form>
    );
};

export default AddTrainingCenter;
