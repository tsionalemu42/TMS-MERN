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
  const [showEditModal, setShowEditModal] = useState(false); // Control modal visibility
  const [editData, setEditData] = useState({
    locationName: "",
    buildings: [],
  }); // Store the data to be edited

  // Handle Edit Click - Open Edit Modal with selected data
  const handleEdit = (center) => {
    setSelectedId(center._id); // Set the selected center ID
    setEditData({
      locationName: center.locationName,
      buildings: center.buildings,
    }); // Populate data for editing
    setShowEditModal(true); // Show the modal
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

      // Close modal after successful update
      setShowEditModal(false);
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
    <div>
      <h3>Training Centers</h3>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ width: "30%", border: "1px solid #ccc", padding: "8px" }}>Location Name</th>
            <th style={{ width: "20%", border: "1px solid #ccc", padding: "8px" }}>No Of Buildings</th>
            <th style={{ width: "20%", border: "1px solid #ccc", padding: "8px" }}>No Of Active Rooms</th>
            <th style={{ width: "20%", border: "1px solid #ccc", padding: "8px" }}>No Of Inactive Rooms</th>
            <th style={{ width: "20%", border: "1px solid #ccc", padding: "8px" }}>No Of Rooms</th>
            <th style={{ width: "10%", border: "1px solid #ccc", padding: "8px" }}>Actions</th>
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

            // Determine if the current center is selected
            const isSelected = center._id === selectedId;

            return (
              <tr
                key={center._id}
                style={{
                  backgroundColor: isSelected ? "#e6f7ff" : "transparent", // Highlight selected row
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
                    setSelectedId(center._id); // Set the selected ID in local state to highlight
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
            <td style={{ border: "1px solid #ccc", padding: "8px", fontWeight: "bold" }}>
              Totals
            </td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              {totals.totalBuildings}
            </td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              {totals.totalActiveRooms}
            </td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              {totals.totalInactiveRooms}
            </td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              {totalRooms}
            </td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}></td>
          </tr>
        </tfoot>
      </table>

      {/* Edit Modal */}
      {showEditModal && (
        <div style={modalStyle}>
          <div style={modalContentStyle}>
            <h2>Edit Training Center</h2>
            <form onSubmit={handleSubmitEdit}>
              <div>
                <label htmlFor="locationName">Location Name</label>
                <input
                  type="text"
                  id="locationName"
                  name="locationName"
                  value={editData.locationName}
                  onChange={handleEditChange}
                  required
                />
              </div>
              {/* You can add other fields for buildings, etc. if needed */}
              <button type="submit">Update</button>
              <button type="button" onClick={() => setShowEditModal(false)}>Cancel</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Inline styles for the modal
const modalStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modalContentStyle = {
  backgroundColor: "#fff",
  padding: "20px",
  borderRadius: "5px",
  width: "400px",
  boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
};

export default TrainingCenterList;
