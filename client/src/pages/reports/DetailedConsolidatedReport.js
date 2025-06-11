import React, { useState, useEffect } from "react";
import { Alert, Spinner } from "react-bootstrap";

import YearSelector from "../../components/Report/selectors/YearSelector";
import RoleSelector from "../../components/Report/selectors/RoleSelector";
import ReportHeaderSelector from "../../components/Report/selectors/ReportHeaderSelector";
import GenderSpecificSelector from "../../components/Report/selectors/GenderSpecificSelector";
import OrganizationSelector from "../../components/Report/selectors/OrganizationSelector";
import ExcludeZeroDataSelector from "../../components/Report/selectors/ExcludeZeroDataSelector";

const DetailedConsolidatedReport = () => {
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [totalRoles, setTotalRoles] = useState(0); // Track total roles

  const [selectedOrgs, setSelectedOrgs] = useState([]);
  const [totalOrgs, setTotalOrgs] = useState(0); // Track total orgs
  
  const [selectedGenderSpecific, setSelectedGenderSpecific] = useState(false);
  const [selectedReportHeader, setSelectedReportHeader] = useState(true);
  const [selectedExcludeZeroData, setSelectedExcludeZeroData] = useState(false);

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
            <div className="card-header"><h5><b>Detailed Consolidated Report</b></h5></div>
            <div className="card-body">
      

              
              <div style={{padding: "0 0 20px 20px", display: "flex", gap: "40px" }}>
              
                  <YearSelector
                      selectedYear={selectedYear}
                      setSelectedYear={setSelectedYear}
                  /> 
                
                  </div>

              <div style={{padding: "0 0 20px 20px", display: "flex", gap: "40px" }}>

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

              <div style={{padding: "20px 0 20px 30px", display: "flex", gap: "90px" }}>
                <GenderSpecificSelector 
                  selectedGenderSpecific={selectedGenderSpecific} 
                  setSelectedGenderSpecific={setSelectedGenderSpecific} 
                />

                <ExcludeZeroDataSelector
                  selectedExcludeZeroDataSelector={selectedExcludeZeroData}
                  setSelectedExcludeZeroDataSelector={setSelectedExcludeZeroData}
                />
              </div>

              
              <div className="form-check mb-3" style={{padding: "60px 0 0 30px " }}>
                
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
                      selectedYear,
                      selectedOrgs,
                      selectedRoles,
                      selectedGenderSpecific,
                      selectedExcludeZeroData,
                      selectedReportHeader,
                    };
                    // Post criteria directly to the PDF endpoint
                    try {
                    const response = await fetch(
                      "http://localhost:5000/api/reports/detailed-consolidated-report/pdf",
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

export default DetailedConsolidatedReport;
