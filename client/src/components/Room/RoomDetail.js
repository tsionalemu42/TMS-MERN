// import React, { useState } from 'react';

// const RoomDetail = ({ room, onRoomUpdate }) => {
//     const [isEditing, setIsEditing] = useState(false);
//     const [roomData, setRoomData] = useState({ ...room });

//     const handleToggleEdit = () => setIsEditing(!isEditing);

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setRoomData((prev) => ({
//             ...prev,
//             [name]: value,
//         }));
//     };

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         onRoomUpdate(roomData);
//         setIsEditing(false);
//     };

//     return (
//         <div>
//             <h2>Room: {room.roomNumber}</h2>
//             <p>Capacity: {room.capacity}</p>
//             <p>Availability: {room.available ? "Available" : "Unavailable"}</p>

//             {isEditing ? (
//                 <form onSubmit={handleSubmit}>
//                     <label>
//                         Room Number:
//                         <input
//                             type="text"
//                             name="roomNumber"
//                             value={roomData.roomNumber}
//                             onChange={handleChange}
//                         />
//                     </label>
//                     <label>
//                         Capacity:
//                         <input
//                             type="number"
//                             name="capacity"
//                             value={roomData.capacity}
//                             onChange={handleChange}
//                         />
//                     </label>
//                     <label>
//                         Available:
//                         <select
//                             name="available"
//                             value={roomData.available}
//                             onChange={handleChange}
//                         >
//                             <option value={true}>Yes</option>
//                             <option value={false}>No</option>
//                         </select>
//                     </label>
//                     <button type="submit">Save</button>
//                 </form>
//             ) : (
//                 <button onClick={handleToggleEdit}>Edit Room</button>
//             )}
//         </div>
//     );
// };

// export default RoomDetail;
