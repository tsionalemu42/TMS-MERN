import React, { useState, useEffect } from "react";
import OrganizationSelector from "../../components/Report/selectors/OrganizationSelector";
import RoleSelector from "../../components/Report/selectors/RoleSelector";
import YearSelector from "../../components/Report/selectors/YearSelector";
import EnrollmentStatusSelector from "../../components/Report/selectors/EnrollmentStatusSelector";
import TrainingGroupSelector from "../../components/Report/selectors/TrainingGroupSelector";
import ReportHeaderSelector from "../../components/Report/selectors/ReportHeaderSelector";

import { Alert, Spinner } from "react-bootstrap";
import MonthSelector from "../../components/Report/selectors/MonthSelector";

const TrainingsReport = () => {
  const [selectedOrgs, setSelectedOrgs] = useState([]);
  const [totalOrgs, setTotalOrgs] = useState(0); // Track total organizations
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [totalRoles, setTotalRoles] = useState(0); // Track total roles
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedEnrollmentStatus, setSelectedEnrollmentStatus] = useState("All");
  const [selectedTrainingGroup, setSelectedTrainingGroup] = useState("");
  const [selectedReportHeader, setSelectedReportHeader] = useState(true);
  const [selectedMonthFrom, setSelectedMonthFrom] = useState(11);
  const [selectedMonthTo, setSelectedMonthTo] = useState(10);

  const [error, setError] = useState(null);
  const [fadeOut, setFadeOut] = useState(false);
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    if (error) {
      setFadeOut(false); // Reset fade-out
      const timer = setTimeout(() => setFadeOut(true), 4000); // Start fade-out after 3s
      const removeError = setTimeout(() => setError(null), 5000); // Remove after 4s
  
  
      return () => {
        clearTimeout(timer); // Cleanup in case component re-renders
        clearTimeout(removeError);
      }
    }
  }, [error]); // Runs when 'error' state changes


  return (
    <div className="content-wrapper">
      <section className="content">
        <div className="container-fluid">
          <div className="card shadow-sm">
            <div className="card-header"><h5><b>Trainings Report</b></h5></div>
            <div className="card-body">
      
              <div style={{padding: "20px 0 0 20px", display: "flex", gap: "20px" }}>
                <YearSelector
                  selectedYear={selectedYear}
                  setSelectedYear={setSelectedYear}
                />
               
               <div style={{display: "flex", padding: "0 0 0 150px", gap: "40px" }}>
                  <MonthSelector
                      selectedMonth={selectedMonthFrom}
                      setSelectedMonth={setSelectedMonthFrom}
                      monthLabel="Month From:"
                  />

                  <MonthSelector
                      selectedMonth={selectedMonthTo}
                      setSelectedMonth={setSelectedMonthTo}
                      monthLabel="Month To:"
                  />
                </div>
              </div>

              <div style={{padding: "0 0 0 20px", display: "flex", gap: "40px" }}>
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
              <div style={{padding: "20px 0 0 20px ", display: "flex", gap: "140px" }}>
                <EnrollmentStatusSelector
                  selectedEnrollmentStatus={selectedEnrollmentStatus}
                  setSelectedEnrollmentStatus={setSelectedEnrollmentStatus}
                />
                <TrainingGroupSelector
                  selectedTrainingGroup={selectedTrainingGroup}
                  setSelectedTrainingGroup={setSelectedTrainingGroup}
                />
              </div>

              
              {/* User Appealing Checkbox */}
              <div className="form-check mb-3" style={{padding: "0 0 0 40px " }}>
                
                <ReportHeaderSelector 
                  selectedReportHeader={selectedReportHeader} 
                  setSelectedReportHeader={setSelectedReportHeader} 
                />

              </div>


              </div>
              <div align="center" style={{padding: "0px", gap: "40px", height: "60px"}}>

                {error && (
                  <Alert 
                    variant="danger" 
                    style={{
                      opacity: fadeOut ? 0 : 1,
                      transition: "opacity 1s ease-out"
                    }}
                  > 
                    {error}
                  </Alert>
                )}

                {loading && ( // Display spinner while loading
                        <div className="d-flex justify-content-center mt-3">
                          <Spinner animation="border" role="status" variant="primary" className="me-2">                            
                          </Spinner>
                          <span>Generating Report...</span>
                        </div>
                      )}

              </div>
              <div className="card-footer" align="center">
                
                {/* Button to generate PDF report by calling your Express endpoint */}
                <button className="btn btn-primary"
                  onClick={async () => {
                    setError(null);  // Reset error before fetching
                    setLoading(true);  // Show spinner before fetching

                    // Build criteria based on user selections
                    const criteria = {
                      selectedOrgs,
                      selectedRoles,
                      selectedYear,
                      selectedMonthFrom,
                      selectedMonthTo,
                      selectedEnrollmentStatus,
                      selectedTrainingGroup,
                      selectedReportHeader,
                    };
                    // Post criteria directly to the PDF endpoint
                    try {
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

                    // Try to parse JSON if the response is not empty
                    const contentType = response.headers.get("content-type");

                    if (contentType && contentType.includes("application/json")) {
                      const data = await response.json(); // Convert response to JSON

                      if (data.message) {
                        setError(data.message);  // Show alert if message exists
                        setLoading(false);  // Hide spinner
                        return;
                      }
                      
                    }

                    if(response.ok) {
                      // Open the generated PDF in a new window/tab
                      const blob = await response.blob();
                      // const blob = new Blob([data], { type: "application/pdf" });
                      const url = window.URL.createObjectURL(blob);
                      window.open(url);
                    } else {
                      console.error("PDF generation failed");
                    }
                  } catch (error){
                    console.error("Error generating report:", error);
                    setError("Failed to generate report.");
                  } finally{
                    setLoading(false);  // Hide spinner after completion
                  }
                }}
              >
                Generate Report
              </button>
            </div>                  
          </div>
        </div>
      </section>    
    </div>
  );
};

export default TrainingsReport;
