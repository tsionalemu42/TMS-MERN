import React, { useState } from "react";
//import ReportTable from "../components/Report/ReportSchedule";
import ReportSchedule from "../../components/Report/ReportSchedule";
import "bootstrap/dist/css/bootstrap.min.css";

const ScheduleReportPage = () => {
  const [startDate, setStartDate] = useState("2023-01-01");
  const [endDate, setEndDate] = useState("2023-12-31");
  const [trainingType, setTrainingType] = useState("");
  const [roleId, setRoleId] = useState("");

  const [refreshKey, setRefreshKey] = useState(0);

  const handleGenerateReport = () => {
    if (new Date(startDate) > new Date(endDate)) {
      alert("Start date cannot be after the end date.");
      return;
    }
    setRefreshKey(refreshKey + 1);
  };

  return (
    <div className="container my-5">
      <h1 className="text-center mb-4">Training Report</h1>

      {/* Filter Section */}
      <div className="row mb-4">
        <div className="col-md-3">
          <label htmlFor="startDate" className="form-label">
            Start Date
          </label>
          <input
            type="date"
            id="startDate"
            className="form-control"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <label htmlFor="endDate" className="form-label">
            End Date
          </label>
          <input
            type="date"
            id="endDate"
            className="form-control"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <label htmlFor="trainingType" className="form-label">
            Training Type
          </label>
          <input
            type="text"
            id="trainingType"
            className="form-control"
            value={trainingType}
            onChange={(e) => setTrainingType(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <label htmlFor="roleId" className="form-label">
            Role ID
          </label>
          <input
            type="text"
            id="roleId"
            className="form-control"
            value={roleId}
            onChange={(e) => setRoleId(e.target.value)}
          />
        </div>
        <div className="col-md-12 d-flex justify-content-end mt-3">
          <button className="btn btn-primary" onClick={handleGenerateReport}>
            Generate Report
          </button>
        </div>
      </div>

      {/* Report Table */}
      <ReportSchedule
        key={refreshKey}
        startDate={startDate}
        endDate={endDate}
        trainingType={trainingType}
        roleId={roleId}
      />
    </div>
  );
};

export default ScheduleReportPage;
