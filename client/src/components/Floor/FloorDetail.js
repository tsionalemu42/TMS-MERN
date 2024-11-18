import React from 'react';
import RoomList from '../Room/RoomList';
import RoomForm from '../Room/RoomForm';

const FloorDetail = ({ floor, onRoomAdd, onRoomDelete, onRoomEdit }) => (
    <div>
        <h2>Floor: {floor.floorNumber}</h2>
        <h3>Rooms</h3>

        {/* Render the Room list with CRUD options */}
        <RoomList
            rooms={floor.rooms}
            onAdd={onRoomAdd}
            onDelete={onRoomDelete}
            onEdit={onRoomEdit}
        />

        {/* Optional: Form to add a new room if required */}
        <RoomForm onSubmit={onRoomAdd} />
    </div>
);

export default FloorDetail;
