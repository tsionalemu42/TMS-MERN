// // src/components/Building/AddBuilding.js
// import React, { useState } from 'react';

// const AddBuilding = ({ trainingCenterId, setBuildings }) => {
//     const [buildingName, setBuildingName] = useState('');

//     const handleAddBuilding = async () => {
//         try {
//             const response = await fetch(`/api/trainingCenters/${trainingCenterId}/buildings`, {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({ buildingName }),
//             });
//             if (response.ok) {
//                 const updatedTrainingCenter = await response.json();
//                 console.log("Updated buildings after add:", updatedTrainingCenter.buildings);
//                 setBuildings(updatedTrainingCenter.buildings); // Update buildings list
//                 setBuildingName(''); // Clear input
//             } else {
//                 console.error('Failed to add building');
//             }
//         } catch (error) {
//             console.error('Error adding building:', error);
//         }
//     };

//     return (
//         <div>
//             <input
//                 type="text"
//                 value={buildingName}
//                 onChange={(e) => setBuildingName(e.target.value)}
//                 placeholder="Building Name"
//             />
//             <button onClick={handleAddBuilding}>Add Building</button>
//         </div>
//     );
// };

// export default AddBuilding;

import React, { useState } from "react";

const AddBuilding = ({ trainingCenterId, setBuildings }) => {
  const [buildingName, setBuildingName] = useState("");

  const handleAddBuilding = async () => {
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
        console.log(
          "Updated buildings after add:",
          updatedTrainingCenter.buildings
        );
        setBuildings(updatedTrainingCenter.buildings); // Update buildings list
        setBuildingName(""); // Clear input
      } else {
        console.error("Failed to add building");
      }
    } catch (error) {
      console.error("Error adding building:", error);
    }
  };

  return (
    <div className="card p-3 shadow-sm mb-4">
      <h7 className="card-title">Add Building</h7>
      <div className="input-group mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Enter building name"
          value={buildingName}
          onChange={(e) => setBuildingName(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleAddBuilding}>
          Add
        </button>
      </div>
    </div>
  );
};

export default AddBuilding;
