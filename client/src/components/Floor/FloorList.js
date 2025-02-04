import React from "react";

const FloorList = ({
  floorData,
  setSelectedFloor,
  trainingCenterId,
  buildingId,
  fetchFloors, // Function to refresh floor data
}) => {
  const handleEdit = async (floor) => {
    const updatedFloorNumber = prompt(
      "Enter new floor number:",
      floor.floorNumber
    );
    if (!updatedFloorNumber) return; // Exit if no input
  
    // Check if trainingCenterId, buildingId, and floor._id are present
    if (!trainingCenterId || !buildingId || !floor._id) {
      console.error("Missing required IDs for update:", {
        trainingCenterId,
        buildingId,
        floorId: floor._id,
      });
      alert("Cannot update floor. Missing required identifiers.");
      return;
    }
  
    try {
      const response = await fetch(
        `/api/trainingCenters/${trainingCenterId}/buildings/${buildingId}/floors/${floor._id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ floorNumber: updatedFloorNumber }),
        }
      );
  
      if (!response.ok) {
        const errorText = await response.text();
        console.error("Failed to update floor:", errorText);
        alert(`Failed to update floor: ${errorText}`);
        return;
      }
  
      alert("Floor updated successfully!");
      window.location.reload(); // Refresh the page after update
    } catch (error) {
      console.error("Error updating floor:", error);
      alert("An error occurred while updating the floor.");
    }
  };
  
  const handleDelete = async (floorId) => {
    if (!window.confirm("Are you sure you want to delete this floor?")) return;
  
    // Check if trainingCenterId, buildingId, and floorId are present
    if (!trainingCenterId || !buildingId || !floorId) {
      console.error("Missing required IDs for delete:", {
        trainingCenterId,
        buildingId,
        floorId,
      });
      alert("Cannot delete floor. Missing required identifiers.");
      return;
    }
  
    try {
      const response = await fetch(
        `/api/trainingCenters/${trainingCenterId}/buildings/${buildingId}/floors/${floorId}`,
        { method: "DELETE" }
      );
  
      if (!response.ok) {
        const errorText = await response.text();
        console.error("Failed to delete floor:", errorText);
        alert(`Failed to delete floor: ${errorText}`);
        return;
      }
  
      alert("Floor deleted successfully!");
      window.location.reload(); // Refresh the page after delete
    } catch (error) {
      console.error("Error deleting floor:", error);
      alert("An error occurred while deleting the floor.");
    }
  };

  return (
    <div>
      <h3>Floors</h3>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Floor Number
            </th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Total Rooms
            </th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Active Rooms
            </th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Active Room Capacity
            </th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Inactive Rooms
            </th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Inactive Room Capacity
            </th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {floorData && floorData.length > 0 ? (
            floorData.map((floor, index) => {
              const totalRooms = floor.rooms.length;

              // Calculate active rooms and inactive rooms
              const activeRooms = floor.rooms.filter(room => room.available);
              const inactiveRooms = floor.rooms.filter(room => !room.available);

              const activeRoomCapacity = activeRooms.reduce(
                (sum, room) => sum + room.capacity,
                0
              );
              const inactiveRoomCapacity = inactiveRooms.reduce(
                (sum, room) => sum + room.capacity,
                0
              );

              return (
                <tr
                  key={floor._id || index} // Fallback to index if _id is not available
                  onClick={() => setSelectedFloor(floor)} // Click selects the floor
                  style={{ cursor: "pointer" }}
                >
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                    {floor.floorNumber || `Floor ${index + 1}`}
                  </td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                    {totalRooms}
                  </td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                    {activeRooms.length}
                  </td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                    {activeRoomCapacity}
                  </td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                    {inactiveRooms.length}
                  </td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                    {inactiveRoomCapacity}
                  </td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleEdit(floor);
                      }}
                    >
                      Edit
                    </a>{" "}
                    |
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleDelete(floor._id);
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
                No floors available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default FloorList;
