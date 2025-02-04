import React, { useState } from "react";

const BuildingList = ({
  buildingData,
  trainingCenterId,
  onEditClick,
  onDeleteClick,
  setSelectedBuilding
}) => {
  const [selectedBuilding, setSelectedBuildingState] = useState(null);

  // Helper function to calculate building stats
  const calculateBuildingStats = (building) => {
    const totalFloors = building.floors?.length || 0;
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
      inactiveRoomCapacity
    };
  };

  // Handle row selection (highlight)
  const handleRowClick = (building) => {
    // Toggle the selection of the building
    setSelectedBuildingState(building._id === selectedBuilding?._id ? null : building);
    setSelectedBuilding(building);  // Pass the selected building to parent
  };

  // Handle delete click
  const handleDelete = (building) => {
    // Ask for confirmation before deleting
    const confirmDelete = window.confirm(`Are you sure you want to delete the building "${building.buildingName}"?`);
    if (confirmDelete) {
      // Proceed with delete if confirmed
      deleteBuilding(building);
    }
  };

  // Delete the building (actual delete operation)
  const deleteBuilding = async (building) => {
    try {
      const url = `http://localhost:3000/api/trainingCenters/${trainingCenterId}/buildings/${building._id}`;
      const response = await fetch(url, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete building');
      }

      // Notify parent that the building was deleted (can trigger re-fetch, state update, etc.)
      onDeleteClick(building);
    } catch (error) {
      console.error("Error deleting building:", error);
    }
  };

  // Handle Edit building
  const handleEdit = async (building) => {
    // Assuming `onEditClick` triggers the form/modal for editing
    const updatedBuilding = { ...building }; // Make a copy of the building data
    const updatedBuildingName = prompt("Enter new building name", building.buildingName);

    if (updatedBuildingName && updatedBuildingName !== building.buildingName) {
      updatedBuilding.buildingName = updatedBuildingName; // Update the building name

      try {
        const url = `http://localhost:3000/api/trainingCenters/${trainingCenterId}/buildings/${building._id}`;
        const response = await fetch(url, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updatedBuilding),
        });

        if (!response.ok) {
          throw new Error('Error updating building. Please try again.');
        }

        // Refresh the page after successful update
        window.location.reload();

      } catch (error) {
        console.error("Error updating building:", error);
        alert("Failed to update building. Please try again.");
      }
    }
  };

  return (
    <div>
      <h3>Buildings</h3>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Building Name</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Total Floors</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Active Rooms</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Inactive Rooms</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Active Room Capacity</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Inactive Room Capacity</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {buildingData && buildingData.length > 0 ? (
            buildingData.map((building) => {
              const stats = calculateBuildingStats(building);
              const isSelected = selectedBuilding?._id === building._id; // Check if the building is selected

              return (
                <tr
                  key={building._id}
                  onClick={() => handleRowClick(building)} // Handle row click to toggle selection
                  style={{
                    cursor: "pointer",
                    backgroundColor: isSelected ? "#f0f0f0" : "transparent", // Highlight selected row
                  }}
                >
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                    {building.buildingName}
                  </td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                    {stats.totalFloors}
                  </td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                    {stats.totalActiveRooms}
                  </td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                    {stats.totalInactiveRooms}
                  </td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                    {stats.activeRoomCapacity}
                  </td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                    {stats.inactiveRoomCapacity}
                  </td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEdit(building); // Trigger edit function
                      }}
                    >
                      Edit
                    </a>{" "}
                    |
                    <a
                      href="#"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(building); // Trigger delete function
                      }}
                    >
                      Delete
                    </a>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td
                colSpan="7"
                style={{
                  textAlign: "center",
                  border: "1px solid #ccc",
                  padding: "8px",
                }}
              >
                No buildings available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default BuildingList;
