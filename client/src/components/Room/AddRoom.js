// src/components/Room/AddRoom.js
import React, { useState } from 'react';

const AddRoom = ({ trainingCenterId, buildingId, floorId, setSelectedFloor }) => {
    const [roomNumber, setRoomNumber] = useState('');
    const [capacity, setCapacity] = useState('');
    const [available, setAvailable] = useState(true);

      // Debugging: Log the submitted IDs
      console.log("Submitting with IDs -", {
        trainingCenterId,
        buildingId,
        floorId
    });
    
    const handleSubmit = async (e) => {
        e.preventDefault();

      

        // Check if trainingCenterId, buildingId, and floorId are defined
        if (!trainingCenterId || !buildingId || !floorId) {
            console.error("Error: trainingCenterId, buildingId, or floorId is missing");
            alert("Please select a training center, building, and floor before adding a room.");
            return;
        }

        // Validate capacity input
        const parsedCapacity = parseInt(capacity);
        if (isNaN(parsedCapacity) || parsedCapacity <= 0) {
            alert("Capacity must be a positive number.");
            return;
        }

        try {
            const response = await fetch(`/api/trainingCenters/${trainingCenterId}/buildings/${buildingId}/floors/${floorId}/rooms`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ roomNumber, capacity: parsedCapacity, available }),
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error('Failed to add room:', response.status, errorText);
                throw new Error('Failed to add room');
            }

            const newRoom = await response.json();
            setSelectedFloor((prev) => ({
                ...prev,
                rooms: [...(prev.rooms || []), newRoom],
            }));

            // Reset form fields
            setRoomNumber('');
            setCapacity('');
            setAvailable(true);
        } catch (error) {
            console.error("Error adding room:", error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={roomNumber}
                onChange={(e) => setRoomNumber(e.target.value)}
                placeholder="Room Number"
                required
            />
            <input
                type="number"
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
                placeholder="Capacity"
                required
            />
            <label>
                Available:
                <input
                    type="checkbox"
                    checked={available}
                    onChange={(e) => setAvailable(e.target.checked)}
                />
            </label>
            <button type="submit">Add Room</button>
        </form>
    );
};

export default AddRoom;
