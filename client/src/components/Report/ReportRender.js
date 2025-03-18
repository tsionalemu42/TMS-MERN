import React from "react";
import "./reportStyles.css";
import headerImage from "./header-img.png";

function ReportRender({ reportData }) {
  if (!reportData) {
    return <p>Loading report...</p>;
  }

  const printTimestamp = new Date().toLocaleString();
  const reportUrl = window.location.href;

  return (
    <div className="report-container">
      {/* Print Button (visible on screen only) */}
      <div className="print-button-container no-print">
        <button onClick={() => window.print()}>Print Report</button>
      </div>
      <table className="report-table">
        <thead>
          {/* Report Header: Logo and header information */}
          <tr>
            <td colSpan="6">
              <div className="report-header-area">
                <img
                  src={headerImage}
                  alt="Header Logo"
                  className="header-image"
                />
                <table className="header-table">
                  <tbody>
                    <tr>
                      <td><strong>Year:</strong></td>
                      <td>{reportData.header.selectedYear}</td>
                      <td><strong>Organizations:</strong></td>
                      <td>{reportData.header.selectedOrganizations}</td>
                      <td><strong>Enrollment Status:</strong></td>
                      <td>{reportData.header.selectedEnrollmentStatus}</td>
                    </tr>
                    <tr>
                      <td><strong>Roles:</strong></td>
                      <td>{reportData.header.selectedRoles}</td>
                      <td><strong>Grouped By:</strong></td>
                      <td colSpan="3">
                        {reportData.header.selectedTrainingGroup || "None"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </td>
          </tr>
          {/* Column Headers */}
          <tr className="data-header">
            <th>Trainee Name</th>
            <th>Organization</th>
            <th>Role</th>
            <th>Schedule</th>
            <th>Training Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {reportData.groups
            ? reportData.groups.map((group, groupIndex) => (
                <React.Fragment key={groupIndex}>
                  <tr className="group-header-row">
                    <td colSpan="6" className="group-header">
                      {group.groupName}
                    </td>
                  </tr>
                  {group.data.map((entry, entryIndex) => (
                    <tr key={entryIndex}>
                      <td>{entry.traineeFullName}</td>
                      <td>{entry.organization}</td>
                      <td>{entry.role}</td>
                      <td>{entry.scheduleName}</td>
                      <td>{entry.trainingDate}</td>
                      <td>{entry.status}</td>
                    </tr>
                  ))}
                </React.Fragment>
              ))
            : reportData.data.map((entry, idx) => (
                <tr key={idx}>
                  <td>{entry.traineeFullName}</td>
                  <td>{entry.organization}</td>
                  <td>{entry.role}</td>
                  <td>{entry.scheduleName}</td>
                  <td>{entry.trainingDate}</td>
                  <td>{entry.status}</td>
                </tr>
              ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="6" className="footer">
              <div>Printed on: {printTimestamp}</div>
              <div>Generated from: {reportUrl}</div>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default ReportRender;
