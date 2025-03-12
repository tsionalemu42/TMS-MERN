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
<div className="card p-3 shadow-sm mb-4"> 
<div className="card-body">       
        <form onSubmit={handleSubmit}>
        <div className="input-group mb-3">
            <input
                type="text"
                value={floorNumber}
                onChange={(e) => setFloorNumber(e.target.value)}
                placeholder="Enter Floor Name"
                className="form-control"
                required
            />
            </div>
            <button type="submit" className="btn btn-primary">Add </button>

        </form>
    </div>    
</div>         
    );
   
};

export default AddFloor;
