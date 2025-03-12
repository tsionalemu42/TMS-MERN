import React, { useState } from "react";
import OrganizationSelector from "../../components/Report/selectors/OrganizationSelector";
import RoleSelector from "../../components/Report/selectors/RoleSelector";
import YearSelector from "../../components/Report/selectors/YearSelector";
import EnrollmentStatusSelector from "../../components/Report/selectors/EnrollmentStatusSelector";
import TrainingGroupSelector from "../../components/Report/selectors/TrainingGroupSelector";

const TrainingsReport = () => {
  const [selectedOrgs, setSelectedOrgs] = useState([]);
  const [totalOrgs, setTotalOrgs] = useState(0); // Track total organizations
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [totalRoles, setTotalRoles] = useState(0); // Track total roles
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedEnrollmentStatus, setSelectedEnrollmentStatus] = useState("All");
  const [selectedTrainingGroup, setSelectedTrainingGroup] = useState("");

  // Existing code to call the JSON API...
  // You might also add a button to trigger JSON report generation

  return (
    <div>
      <h4><b>Trainings Report</b></h4>
      <YearSelector
        selectedYear={selectedYear}
        setSelectedYear={setSelectedYear}
      />
      <div style={{ display: "flex", gap: "20px" }}>
        <OrganizationSelector
          selectedOrgs={selectedOrgs} 
          setSelectedOrgs={setSelectedOrgs} 
          setTotalOrgs={setTotalOrgs} 
        />
        <RoleSelector 
          selectedRoles={selectedRoles} 
          setSelectedRoles={setSelectedRoles} 
          setTotalRoles={setTotalRoles}
        />
      </div>
      <div style={{ display: "flex", gap: "20px" }}>
        <EnrollmentStatusSelector
          selectedEnrollmentStatus={selectedEnrollmentStatus}
          setSelectedEnrollmentStatus={setSelectedEnrollmentStatus}
        />
        <TrainingGroupSelector
          selectedTrainingGroup={selectedTrainingGroup}
          setSelectedTrainingGroup={setSelectedTrainingGroup}
        />
      </div>
      {/* Button to trigger JSON report generation (if needed) */}
      <div>
        <button onClick={() => {
          // trigger JSON report generation if needed
        }}>
          Generate Report
        </button>
      </div>
      <div>
        {/* Button to generate PDF report by calling your Express endpoint */}
        <button
          onClick={async () => {
            // Build criteria based on user selections
            const criteria = {
              selectedOrgs,
              selectedRoles,
              selectedYear,
              selectedEnrollmentStatus,
              selectedTrainingGroup,
            };
            // Post criteria directly to the PDF endpoint
            const response = await fetch(
              "http://localhost:5000/api/reports/trainings-report/pdf",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(criteria),
              }
            );
            
            if (response.ok) {
              // Open the generated PDF in a new window/tab
              const blob = await response.blob();
              const url = window.URL.createObjectURL(blob);
              window.open(url);
            } else {
              console.error("PDF generation failed");
            }
          }}
        >
          Generate PDF Report
        </button>
      </div>
    </div>
  );
};

export default TrainingsReport;
