import React, { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

const calculateBuildingStats = (building) => {
  let totalFloors = building.floors?.length || 0;
  let totalActiveRooms = 0;
  let totalInactiveRooms = 0;
  let activeRoomCapacity = 0;
  let inactiveRoomCapacity = 0;

  building.floors?.forEach((floor) => {
    floor.rooms?.forEach((room) => {
      if (room.available) {
        totalActiveRooms++;
        activeRoomCapacity += room.capacity || 0;
      } else {
        totalInactiveRooms++;
        inactiveRoomCapacity += room.capacity || 0;
      }
    });
  });

  return {
    totalFloors,
    totalActiveRooms,
    totalInactiveRooms,
    activeRoomCapacity,
    inactiveRoomCapacity,
  };
};

const BuildingList = ({ buildingData, trainingCenterId, onDeleteClick, setSelectedBuilding }) => {
  const [selectedId, setSelectedId] = useState(null);
  const [editData, setEditData] = useState({ buildingName: "" });

  const handleEdit = (building) => {
    setSelectedId(building._id);
    setEditData({ buildingName: building.buildingName });
  };

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleSubmitEdit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:3000/api/trainingCenters/${trainingCenterId}/buildings/${selectedId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editData),
      });
      if (!response.ok) throw new Error("Failed to update building");
      setSelectedId(null);
      window.location.reload();
    } catch (error) {
      console.error("Error updating building:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this building?")) {
      try {
        const response = await fetch(`http://localhost:3000/api/trainingCenters/${trainingCenterId}/buildings/${id}`, { method: "DELETE" });
        if (!response.ok) throw new Error("Failed to delete building");
        window.location.reload();
      } catch (error) {
        console.error("Error deleting building:", error);
      }
    }
  };

  return (
    <div className="card shadow-sm mb-4">
      {selectedId && (
        <div style={editFormStyle}>
          <b>Edit Building Name</b>
          <form onSubmit={handleSubmitEdit}>
            <input
              type="text"
              name="buildingName"
              className="form-control"
              value={editData.buildingName}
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
            <th style={{ width: "25%", border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>Building Name</th>
            <th style={{ width: "15%", border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>Total Floors</th>
            <th style={{ width: "15%", border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>Active Rooms</th>
            <th style={{ width: "15%", border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>Inactive Rooms</th>
            <th style={{ width: "15%", border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>Active Capacity</th>
            <th style={{ width: "15%", border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>Inactive Capacity</th>
            <th style={{ width: "10%", border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {buildingData.map((building) => {
            const stats = calculateBuildingStats(building);
            return (
              <tr key={building._id}>
                <td style={{ border: "1px solid #ccc", padding: "8px" }} onClick={() => setSelectedBuilding(building)}>{building.buildingName}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{stats.totalFloors}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{stats.totalActiveRooms}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{stats.totalInactiveRooms}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{stats.activeRoomCapacity}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{stats.inactiveRoomCapacity}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                  <FaEdit className="text-primary me-3" style={{ cursor: "pointer" }} onClick={() => handleEdit(building)} />
                  <FaTrash className="text-danger" style={{ cursor: "pointer" }} onClick={() => handleDelete(building._id)} />
                </td>
              </tr>
            );
          })}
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

export default BuildingList;
