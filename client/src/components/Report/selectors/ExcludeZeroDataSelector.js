import React from "react";

const ExcludeZeroDataSelector = ({ selectedExcludeZeroDataSelector, setSelectedExcludeZeroDataSelector }) => {
  return (
    <div className="form-check mb-3" >
      <input 
        type="checkbox" 
        id="excludeZeroValuedData" 
        className="form-check-input"
        checked={selectedExcludeZeroDataSelector}  // Controlled component
        onChange={(e) => setSelectedExcludeZeroDataSelector(e.target.checked)} // Update state on change
      />
      <label className="form-check-label" htmlFor="excludeZeroValuedData">
        Exclude zero-valued data
      </label>
    </div>
  );
};

export default ExcludeZeroDataSelector;
