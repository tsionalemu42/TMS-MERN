//REACT PAGE
import React, { useState, useEffect } from "react";
import axios from "axios";
import ReportConsolidatePB from "../../components/Report/ReportConsolidatePB";
const ReportPage = () => {
  const [year, setYear] = useState(new Date().getFullYear());
  const [report, setReport] = useState([]);
  const [roles, setRoles] = useState([]);


  const fetchReport = async () => {
    try {
      const response = await axios.get("/api/reports/reportbyorg", {
        params: { year: year },  // Dynamically use the state variable for the year
      });
  
      console.log("Fetched Data:", response.data); // ✅ Keep this for debugging
  
      // ✅ Update the state correctly
      setReport(response.data.data); 
      setRoles(response.data.roles);
  
    } catch (error) {
      console.error("Error fetching report:", error);
    }
  };
  
  
  useEffect(() => {
    fetchReport();
  }, [year]);

  
  return (
    <div>      
<h2 id="center" style={{ textAlign: "center" }}>
Consolidated Report by Public Body
</h2>

      <h4>Training Report for {year}</h4>
      <input
        type="number"
        value={year}
        onChange={(e) => setYear(e.target.value)}
        placeholder="Enter year"
      />
      <ReportConsolidatePB report={report} roles={roles} />

    </div>
  );
};
export default ReportPage;





