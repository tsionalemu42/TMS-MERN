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
      
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="locationName" className="form-label">
              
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
            Add
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTrainingCenter;
