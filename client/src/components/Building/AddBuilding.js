import React, { useState } from "react";

const AddBuilding = ({ trainingCenterId, setBuildings }) => {
  const [buildingName, setBuildingName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission behavior

    // Ensure trainingCenterId is available
    if (!trainingCenterId) {
      console.error("Error: trainingCenterId is missing");
      return;
    }

    try {
      const response = await fetch(
        `/api/trainingCenters/${trainingCenterId}/buildings`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ buildingName }),
        }
      );

      if (response.ok) {
        const updatedTrainingCenter = await response.json();
        console.log("Updated buildings after add:", updatedTrainingCenter.buildings);
        setBuildings(updatedTrainingCenter.buildings); // Update buildings list
        setBuildingName(""); // Clear input after successful add
      } else {
        const errorText = await response.text();
        console.error("Failed to add building:", response.status, errorText);
      }
    } catch (error) {
      console.error("Error adding building:", error);
    }
  };

  return (
    <div className="card p-3 shadow-sm mb-4">
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="input-group mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Enter building name"
              value={buildingName}
              onChange={(e) => setBuildingName(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Add 
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBuilding;
