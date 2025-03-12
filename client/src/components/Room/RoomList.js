import React, { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

const RoomList = ({ roomData, fetchRooms, trainingCenterId, buildingId, floorId }) => {
  const [selectedRoomId, setSelectedRoomId] = useState(null);
  const [editData, setEditData] = useState({ roomNumber: "", capacity: "", available: false });

  // Handle Edit Click
  const handleEdit = (room) => {
    setSelectedRoomId(room._id);
    setEditData({
      roomNumber: room.roomNumber,
      capacity: room.capacity,
      available: room.available,
    });
  };

  // Handle input changes in the edit form
  const handleEditChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Handle form submission to update room
  const handleSubmitEdit = async (e) => {
    e.preventDefault();

    if (!trainingCenterId || !buildingId || !floorId || !selectedRoomId) {
      alert("Cannot update room. Missing required identifiers.");
      return;
    }

    try {
      const response = await fetch(
        `/api/trainingCenters/${trainingCenterId}/buildings/${buildingId}/floors/${floorId}/rooms/${selectedRoomId}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editData),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update room");
      }

      setSelectedRoomId(null);
      setEditData({ roomNumber: "", capacity: "", available: false });
      fetchRooms(); // Ensure data is refreshed
      window.location.reload(); // Refresh the page to reflect updated data
    } catch (error) {
      console.error("Error updating room:", error);
      window.location.reload(); // Refresh the page upon error
    }
  };

  // Handle Delete Room
  const handleDelete = async (roomId) => {
    if (!window.confirm("Are you sure you want to delete this room?")) return;

    try {
      const response = await fetch(
        `/api/trainingCenters/${trainingCenterId}/buildings/${buildingId}/floors/${floorId}/rooms/${roomId}`,
        { method: "DELETE" }
      );

      if (!response.ok) throw new Error("Failed to delete room");

      fetchRooms(); // Ensure data is refreshed
    } catch (error) {
      console.error("Error deleting room:", error);
      window.location.reload(); // Refresh the page upon error
    }
  };

  return (
    <div className="card shadow-sm mb-4">
      {/* Edit form */}
      {selectedRoomId && (
        <div style={editFormStyle}>
          <b>Edit Room</b>
          <form onSubmit={handleSubmitEdit}>
            <div className="mb-3">
              <input
                type="text"
                name="roomNumber"
                className="form-control"
                value={editData.roomNumber}
                onChange={handleEditChange}
                required
              />
            </div>
            <div className="mb-3">
              <input
                type="number"
                name="capacity"
                className="form-control"
                value={editData.capacity}
                onChange={handleEditChange}
                required
              />
            </div>
            <div className="mb-3">
              <label>
                <input
                  type="checkbox"
                  name="available"
                  checked={editData.available}
                  onChange={handleEditChange}
                />
                Available
              </label>
            </div>
            <div style={{ marginTop: "10px" }}>
              <button type="submit" style={buttonStyle}>Update</button>
              <button type="button" onClick={() => setSelectedRoomId(null)} style={buttonStyle}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead className="bg-secondary text-white">
          <tr>
            <th style={tableHeaderStyle}>Room Name (Number)</th>
            <th style={tableHeaderStyle}>Capacity</th>
            <th style={tableHeaderStyle}>Available</th>
            <th style={tableHeaderStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {roomData.length > 0 ? (
            roomData.map((room) => (
              <tr key={room._id} style={{ backgroundColor: room._id === selectedRoomId ? "#f0f8ff" : "" }}>
                <td style={tableCellStyle}>{room.roomNumber}</td>
                <td style={tableCellStyle}>{room.capacity}</td>
                <td style={tableCellStyle}>{room.available ? "Yes" : "No"}</td>
                <td style={tableCellStyle}>
                  <FaEdit className="text-primary me-3" style={{ cursor: "pointer" }} onClick={() => handleEdit(room)} />
                  <FaTrash className="text-danger" style={{ cursor: "pointer" }} onClick={() => handleDelete(room._id)} />
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>No rooms available.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

// Styling
const editFormStyle = {
  padding: "15px",
  backgroundColor: "#f9f9f9",
  marginBottom: "5px",
  borderRadius: "15px",
  boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
};

const buttonStyle = {
  padding: "6px 12px",
  margin: "0 5px",
  fontSize: "14px",
  borderRadius: "10px",
  color: "white",
  backgroundColor: "blue",
  cursor: "pointer",
};

const tableHeaderStyle = {
  width: "25%",
  border: "1px solid #ccc",
  padding: "8px",
  textAlign: "center",
};

const tableCellStyle = {
  border: "1px solid #ccc",
  padding: "8px",
};

export default RoomList;
