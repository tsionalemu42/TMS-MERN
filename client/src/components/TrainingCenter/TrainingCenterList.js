import React, { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

// Helper function to calculate building stats (active, inactive rooms, and their capacities)
const calculateBuildingStats = (building) => {
  let totalActiveRooms = 0;
  let totalInactiveRooms = 0;
  let activeRoomCapacity = 0;
  let inactiveRoomCapacity = 0;

  building.floors.forEach((floor) => {
    floor.rooms.forEach((room) => {
      if (room.available) {
        totalActiveRooms += 1;
        activeRoomCapacity += room.capacity;
      } else {
        totalInactiveRooms += 1;
        inactiveRoomCapacity += room.capacity;
      }
    });
  });

  return {
    totalActiveRooms,
    totalInactiveRooms,
    activeRoomCapacity,
    inactiveRoomCapacity,
  };
};

const TrainingCenterList = ({ trainingCenters, setSelectedTrainingCenter, onEditClick }) => {
  const [selectedId, setSelectedId] = useState(null); // State to store the selected training center ID
  const [editData, setEditData] = useState({
    locationName: "",
    buildings: [],
  }); // Store the data to be edited

  // Handle Edit Click - Open Edit form directly in the row
  const handleEdit = (center) => {
    setSelectedId(center._id); // Set the selected center ID
    setEditData({
      locationName: center.locationName,
      buildings: center.buildings,
    }); // Populate data for editing
  };

  // Handle input changes in the edit form
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle form submission to update the training center
  const handleSubmitEdit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`/api/trainingcenters/${selectedId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(editData),
      });

      if (!response.ok) {
        throw new Error("Failed to update training center");
      }

      // Close edit after successful update
      setSelectedId(null);
      // Refresh the page to reflect the updated data
      window.location.reload();
    } catch (error) {
      console.error("Error updating training center:", error);
    }
  };

  // Handle deletion of a training center
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this training center?")) {
      try {
        const response = await fetch(`/api/trainingcenters/${id}`, {
          method: "DELETE",
        });

        if (!response.ok) {
          throw new Error("Failed to delete the training center");
        }

        // Refresh the page after successful deletion
        window.location.reload();
      } catch (error) {
        console.error("Error deleting training center:", error);
      }
    }
  };

  // Calculate total counts for buildings, active rooms, inactive rooms, and total rooms
  const totals = trainingCenters.reduce(
    (acc, center) => {
      center.buildings.forEach((building) => {
        const { totalActiveRooms, totalInactiveRooms } = calculateBuildingStats(building);
        acc.totalBuildings += 1;
        acc.totalActiveRooms += totalActiveRooms;
        acc.totalInactiveRooms += totalInactiveRooms;
      });
      return acc;
    },
    { totalBuildings: 0, totalActiveRooms: 0, totalInactiveRooms: 0 }
  );

  const totalRooms = totals.totalActiveRooms + totals.totalInactiveRooms;

  return (
    <div className="card shadow-sm mb-4">
      {/* Edit form above the table */}
      {selectedId && (
        <div style={editFormStyle}>
          <b>Edit Location Name</b>
          <form onSubmit={handleSubmitEdit}>
            <div>
              <input
                type="text"
                id="locationName"
                name="locationName"
                className="form-control"
                value={editData.locationName}
                onChange={handleEditChange}
                required
              />
            </div>
            {/* Buttons placed beneath the input */}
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
            <th style={{ width: "25%", border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>Location Name</th>
            <th style={{ width: "15%", border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>No of Buildings</th>
            <th style={{ width: "15%", border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>No of Active Rooms</th>
            <th style={{ width: "15%", border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>No of Inactive Rooms</th>
            <th style={{ width: "15%", border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>Total No of Room</th>
            <th style={{ width: "10%", border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {trainingCenters.map((center) => {
            // Calculate stats for this center
            const activeRooms = center.buildings.reduce(
              (acc, building) => acc + calculateBuildingStats(building).totalActiveRooms,
              0
            );
            const inactiveRooms = center.buildings.reduce(
              (acc, building) => acc + calculateBuildingStats(building).totalInactiveRooms,
              0
            );
            const totalRooms = activeRooms + inactiveRooms;

            return (
              <tr
                key={center._id}
                style={{
                  backgroundColor: center._id === selectedId ? "#f0f8ff" : "transparent", // Highlight selected row
                }}
              >
                <td
                  style={{
                    border: "1px solid #ccc",
                    padding: "8px",
                    cursor: "pointer",
                  }}
                  onClick={() => {
                    setSelectedTrainingCenter(center);  // Set the selected center in parent component
                    //setSelectedId(center._id); // Set the selected ID in local state to highlight
                  }}
                >
                  {center.locationName}
                </td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                  {center.buildings.length}
                </td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                  {activeRooms}
                </td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                  {inactiveRooms}
                </td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                  {totalRooms}
                </td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                  <FaEdit
                    className="text-primary me-3"
                    style={{ cursor: "pointer" }}
                    title="Edit Training Center"
                    onClick={() => handleEdit(center)} // Trigger edit functionality
                  />
                  <FaTrash
                    className="text-danger"
                    style={{ cursor: "pointer" }}
                    title="Delete Training Center"
                    onClick={() => handleDelete(center._id)} // Trigger delete functionality
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr>
            <td style={{ border: "1px solid #ccc", padding: "8px", fontWeight: "bold", textAlign: "right" }}>
              Totals
            </td>
            <td style={{ border: "1px solid #ccc", padding: "8px", fontWeight: "bold" }}>
              {totals.totalBuildings}
            </td>
            <td style={{ border: "1px solid #ccc", padding: "8px", fontWeight: "bold" }}>
              {totals.totalActiveRooms}
            </td>
            <td style={{ border: "1px solid #ccc", padding: "8px", fontWeight: "bold" }}>
              {totals.totalInactiveRooms}
            </td>
            <td style={{ border: "1px solid #ccc", padding: "8px", fontWeight: "bold" }}>
              {totalRooms}
            </td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}></td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

// Style for the edit form and buttons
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

export default TrainingCenterList;
