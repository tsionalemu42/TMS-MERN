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
    
        if (!trainingCenterId || !buildingId || !floorId) {
            alert("Please select a training center, building, and floor before adding a room.");
            return;
        }
    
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
    
            // Ensure setSelectedFloor updates the UI properly
            setSelectedFloor((prev) => {
                if (!prev) return prev;
                return {
                    ...prev,
                    rooms: [...(prev.rooms || []), newRoom],
                };
            });
    
            // Reset form fields
            setRoomNumber('');
            setCapacity('');
            setAvailable(true);
    
            // Optionally, fetch the updated list of rooms again
            // await fetchUpdatedRooms();
        } catch (error) {
            console.error("Error adding room:", error);
        }
    };
    

    return (
        <div className="card shadow-sm mb-4"> 
        <div className="card-body">
        <form onSubmit={handleSubmit}>
        <div className="mb-3">
        <label htmlFor="locationName" className="form-label">
              
        </label>

            <input
                type="text"
                value={roomNumber}
                onChange={(e) => setRoomNumber(e.target.value)}
                placeholder="Enter Room Name (Number)"
                className="form-control"
                required
            />
        </div> 
        <div className="mb-2"> 
            <input
                type="number"
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
                placeholder="Enter Room Capacity"
                className="form-control"
                required
            />
            </div>
           <div className="mb-2"> 
            <label>
                <input
                    
                    type="checkbox"
                    checked={available}
                    onChange={(e) => setAvailable(e.target.checked)}
                    
                />
                Available
            </label>
            </div>
            <button type="submit" className="btn btn-primary">Add</button>
        </form>
        </div>
        </div>
    );
};

export default AddRoom;
