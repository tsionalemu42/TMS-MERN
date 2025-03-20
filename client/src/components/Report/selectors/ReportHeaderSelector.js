import React from "react";

const ReportHeaderSelector = ({ selectedReportHeader, setSelectedReportHeader }) => {
  return (
    <div className="form-check mb-3" >
      <input 
        type="checkbox" 
        id="useReportHeader" 
        className="form-check-input"
        checked={selectedReportHeader}  // Controlled component 
        onChange={(e) => setSelectedReportHeader(e.target.checked)} // Update state on change
      />
      <label className="form-check-label" htmlFor="useReportHeader">
        Include report header
      </label>
    </div>
  );
};

export default ReportHeaderSelector;
