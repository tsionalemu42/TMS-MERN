// src/components/Floor/AddFloor.js
import React, { useState } from 'react';

const AddFloor = ({ trainingCenterId, buildingId, setSelectedBuilding }) => {
    const [floorNumber, setFloorNumber] = useState('');

    // Log the IDs to verify they passed correctly
    console.log("trainingCenterId:", trainingCenterId, "buildingId:", buildingId);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Check if trainingCenterId and buildingId are defined
        if (!trainingCenterId || !buildingId) {
            console.error("Error: trainingCenterId or buildingId is missing");
            return;
        }

        try {
            const response = await fetch(`/api/trainingCenters/${trainingCenterId}/buildings/${buildingId}/floors`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ floorNumber }),
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error('Failed to add floor:', response.status, errorText);
                throw new Error('Failed to add floor');
            }

            const newFloor = await response.json();
            setSelectedBuilding((prev) => ({
                ...prev,
                floors: [...(prev.floors || []), newFloor],
            }));
            setFloorNumber('');
        } catch (error) {
            console.error("Error adding floor:", error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={floorNumber}
                onChange={(e) => setFloorNumber(e.target.value)}
                placeholder="Floor Number"
                required
            />
            <button type="submit">Add Floor</button>
        </form>
    );
};

export default AddFloor;
