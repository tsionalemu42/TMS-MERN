import React, { useState, useEffect } from 'react';
import RoomDetail from './RoomDetail'; // Import RoomDetail component

const RoomList = ({
    roomData,
    fetchRooms,
    trainingCenterId,
    buildingId,
    floorId,
    trainingCenterName, // Assume this is passed from the parent
    buildingName, // Assume this is passed from the parent
    floorName, // Assume this is passed from the parent
}) => {
    const [selectedRoom, setSelectedRoom] = useState(null);

    // Calculate the total capacity of active rooms
    const totalCapacity = roomData
        .filter((room) => room.available) // Include only active rooms
        .reduce((sum, room) => sum + (room.capacity || 0), 0); // Sum up capacities

    // Handle Edit Click
    const handleEdit = (room) => {
        setSelectedRoom(room);  // Set selected room when edit button is clicked
    };

    // Handle Update Room (called from RoomDetail)
    const handleRoomUpdate = async (updatedRoom) => {
        if (!trainingCenterId || !buildingId || !floorId || !updatedRoom._id) {
            console.error("Missing required IDs:", {
                trainingCenterId,
                buildingId,
                floorId,
                roomId: updatedRoom._id,
            });
            alert("Cannot update room. Missing required identifiers.");
            return;
        }

        try {
            console.log("Updating Room with Data:", updatedRoom);
            const response = await fetch(
                `/api/trainingCenters/${trainingCenterId}/buildings/${buildingId}/floors/${floorId}/rooms/${updatedRoom._id}`,
                {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(updatedRoom),
                }
            );

            if (!response.ok) {
                const errorText = await response.text();
                console.error("Failed to update room:", errorText);
                alert("Please refresh the page and try again.");
                return;
            }

            // Refresh the entire page after the update operation
            window.location.reload(); // Reload the page to reflect the changes
        } catch (error) {
            console.error("Error updating room:", error);
            alert("Please refresh the page and try again.");
        }
    };

    // Handle Delete Room
    const handleDelete = async (roomId) => {
        if (!window.confirm('Are you sure you want to delete this room?')) return;

        try {
            const response = await fetch(
                `/api/trainingCenters/${trainingCenterId}/buildings/${buildingId}/floors/${floorId}/rooms/${roomId}`,
                { method: 'DELETE' }
            );

            if (!response.ok) throw new Error('Failed to delete room');

            // Refresh the entire page after the delete operation
            window.location.reload(); // Reload the page to reflect the changes
        } catch (error) {
            console.error('Error deleting room:', error.message);
            alert('Please refresh the page and try again.');
        }
    };

    // Add a CSS class for selected row
    const getRowClassName = (room) => {
        return selectedRoom && selectedRoom._id === room._id ? 'selected-row' : '';
    };

    return (
        <div>
            <h3>Room List</h3>

            {/* Display the full sequence of names only when a room is selected */}
            {selectedRoom && (
                <p>
                    <strong>
                        {trainingCenterName} &gt; {buildingName} &gt; {floorName} &gt; {selectedRoom.roomName}
                    </strong>
                </p>
            )}

            <p><strong>Total Capacity (Active Rooms):</strong> {totalCapacity}</p> {/* Display total capacity */}
            
            {/* Room List Table */}
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        <th style={{ border: '1px solid #ccc', padding: '8px' }}>Room Number</th>
                        <th style={{ border: '1px solid #ccc', padding: '8px' }}>Capacity</th>
                        <th style={{ border: '1px solid #ccc', padding: '8px' }}>Available</th>
                        <th style={{ border: '1px solid #ccc', padding: '8px' }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {roomData.map((room) => (
                        <tr
                            key={room._id}
                            className={getRowClassName(room)} // Apply the class based on selection
                            style={{ cursor: 'pointer' }} // Optional: change cursor when hovering
                        >
                            <td style={{ border: '1px solid #ccc', padding: '8px' }}>{room.roomNumber}</td>
                            <td style={{ border: '1px solid #ccc', padding: '8px' }}>{room.capacity}</td>
                            <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                                {room.available ? 'Yes' : 'No'}
                            </td>
                            <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                                <button
                                    onClick={() => handleEdit(room)} // Edit button logic
                                    style={{
                                        marginRight: '8px',
                                        padding: '6px 12px',
                                        backgroundColor: '#007BFF',
                                        color: '#fff',
                                        border: 'none',
                                        borderRadius: '4px',
                                        cursor: 'pointer',
                                    }}
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(room._id)} // Use `room._id` instead of `roomId._id`
                                    style={{
                                        padding: '6px 12px',
                                        backgroundColor: '#DC3545',
                                        color: '#fff',
                                        border: 'none',
                                        borderRadius: '4px',
                                        cursor: 'pointer',
                                    }}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Room Detail for Editing */}
            {selectedRoom && (
                <RoomDetail room={selectedRoom} onRoomUpdate={handleRoomUpdate} />
            )}
        </div>
    );
};

export default RoomList;
