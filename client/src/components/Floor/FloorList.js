import React, { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

const FloorList = ({ floorData, setSelectedFloor, trainingCenterId, buildingId, fetchFloors }) => {
  const [selectedId, setSelectedId] = useState(null);
  const [editData, setEditData] = useState({ floorNumber: "" });

  const handleEdit = (floor) => {
    setSelectedId(floor._id);
    setEditData({ floorNumber: floor.floorNumber });
  };

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };
 // handelsubmit edit code
 const handleSubmitEdit = async (e) => {
  e.preventDefault();
  if (!trainingCenterId || !buildingId || !selectedId) {
    alert("Cannot update floor. Missing required identifiers.");
    return;
  }
  try {
    const response = await fetch(
      `/api/trainingCenters/${trainingCenterId}/buildings/${buildingId}/floors/${selectedId}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editData),
      }
    );

    if (!response.ok) throw new Error("Failed to update floor");

    setSelectedId(null);
    fetchFloors();
  } catch (error) {
    console.error("Error updating floor:", error);
    window.location.reload(); // Refresh the page upon error
  }
};


const handleDelete = async (floorId) => {
  if (!window.confirm("Are you sure you want to delete this floor?")) return;
  try {
    const response = await fetch(
      `/api/trainingCenters/${trainingCenterId}/buildings/${buildingId}/floors/${floorId}`,
      { method: "DELETE" }
    );
    if (!response.ok) throw new Error("Failed to delete floor");
    fetchFloors();
  } catch (error) {
    console.error("Error deleting floor:", error);
    window.location.reload(); // Refresh the page upon error
  }
};


  return (
    <div className="card shadow-sm mb-4">
      {selectedId && (
        <div style={editFormStyle}>
          <b>Edit Floor Number</b>
          <form onSubmit={handleSubmitEdit}>
            <input
              type="text"
              name="floorNumber"
              className="form-control"
              value={editData.floorNumber}
              onChange={handleEditChange}
              required
            />
            <div style={{ marginTop: "10px" }}>
              <button type="submit" style={buttonStyle}>Update</button>
              <button type="button" onClick={() => setSelectedId(null)} style={buttonStyle}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead className="bg-secondary text-white">
          <tr>
            <th style={{ width: "25%", border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>Floor Name</th>
            <th style={{ width: "15%", border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>Total Rooms</th>
            <th style={{ width: "15%", border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>Active Rooms</th>
            <th style={{ width: "15%", border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>Active Room Capacity</th>
            <th style={{ width: "15%", border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>Inactive Rooms</th>
            <th style={{ width: "25%", border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>Inactive Room Capacity</th>
            <th style={{ width: "15%", border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {floorData.length > 0 ? (
            floorData.map((floor) => {
              const totalRooms = floor.rooms.length;
              const activeRooms = floor.rooms.filter(room => room.available);
              const inactiveRooms = floor.rooms.filter(room => !room.available);
              const activeRoomCapacity = activeRooms.reduce((sum, room) => sum + room.capacity, 0);
              const inactiveRoomCapacity = inactiveRooms.reduce((sum, room) => sum + room.capacity, 0);

              return (
                <tr key={floor._id} style={{ backgroundColor: floor._id === selectedId ? "#f0f8ff" : "transparent" }}>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }} onClick={() => setSelectedFloor(floor)}>
                    {floor.floorNumber}
                  </td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>{totalRooms}</td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>{activeRooms.length}</td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>{activeRoomCapacity}</td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>{inactiveRooms.length}</td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>{inactiveRoomCapacity}</td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                    <FaEdit className="text-primary me-3" style={{ cursor: "pointer" }} onClick={() => handleEdit(floor)} />
                    <FaTrash className="text-danger" style={{ cursor: "pointer" }} onClick={() => handleDelete(floor._id)} />
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>No floors available.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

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

export default FloorList;
