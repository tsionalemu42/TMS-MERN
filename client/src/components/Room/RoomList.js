// src/components/Room/RoomList.js
import React from 'react';

const RoomList = ({ roomData, setSelectedRoom }) => {
    return (
        <div>
            <h3>Room List</h3>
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
                        <tr key={room._id}>
                            <td style={{ border: '1px solid #ccc', padding: '8px' }}>{room.roomNumber}</td>
                            <td style={{ border: '1px solid #ccc', padding: '8px' }}>{room.capacity}</td>
                            <td style={{ border: '1px solid #ccc', padding: '8px' }}>{room.available ? 'Yes' : 'No'}</td>
                            <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                                <button 
                                    onClick={() => setSelectedRoom(room)} 
                                    style={{ marginRight: '8px', padding: '6px 12px', backgroundColor: '#007BFF', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                                >
                                    Edit
                                </button>
                                <button 
                                    onClick={() => {
                                        // Call delete function here
                                    }} 
                                    style={{ padding: '6px 12px', backgroundColor: '#DC3545', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default RoomList;
