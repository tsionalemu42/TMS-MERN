import React from "react";

const GenderSpecificSelector = ({ selectedGenderSpecific, setSelectedGenderSpecific }) => {
  return (
    <div className="form-check mb-3" >
      <input 
        type="checkbox" 
        id="useGenderSpecific" 
        className="form-check-input"
        checked={selectedGenderSpecific}  // Controlled component
        onChange={(e) => setSelectedGenderSpecific(e.target.checked)} // Update state on change
      />
      <label className="form-check-label" htmlFor="useGenderSpecific">
        Gender-specific
      </label>
    </div>
  );
};

export default GenderSpecificSelector;
