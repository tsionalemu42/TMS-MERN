// // src/components/TrainingCenter/AddTrainingCenter.js
// import React, { useState } from 'react';

// const AddTrainingCenter = ({ setTrainingCenters }) => {
//     const [locationName, setLocationName] = useState('');

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         const response = await fetch('/api/trainingCenters', { // Replace with your API endpoint
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ locationName }),
//         });
//         const newCenter = await response.json();
//         setTrainingCenters((prev) => [...prev, newCenter]);
//         setLocationName('');
//     };

//     return (
//         <form onSubmit={handleSubmit}>
//             <input
//                 type="text"
//                 value={locationName}
//                 onChange={(e) => setLocationName(e.target.value)}
//                 placeholder="Training Center Location"
//                 required
//             />
//             <button type="submit">Add Training Center</button>
//         </form>
//     );
// };

// export default AddTrainingCenter;

import React, { useState } from "react";

const AddTrainingCenter = ({ setTrainingCenters }) => {
  const [locationName, setLocationName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("/api/trainingCenters", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ locationName }),
    });
    const newCenter = await response.json();
    setTrainingCenters((prev) => [...prev, newCenter]);
    setLocationName("");
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header  text-black">
        <h5 className="mb-0">Add Training Center</h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="locationName" className="form-label">
              Training Center Location
            </label>
            <input
              type="text"
              id="locationName"
              className="form-control"
              value={locationName}
              onChange={(e) => setLocationName(e.target.value)}
              placeholder="Enter location name"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Save
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTrainingCenter;
