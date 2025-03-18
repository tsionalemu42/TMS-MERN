import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import ReportRender from "../components/Report/ReportRender";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const ReportView = () => {
  const query = useQuery();
  const [reportData, setReportData] = useState(null);

  useEffect(() => {
    // Fetch report data from the backend using criteria from query parameters.
    // In a real app, adjust the criteria and API endpoint as needed.
    fetch("http://localhost:5000/api/reports/trainings-report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        selectedYear: query.get("year") || "",
        selectedOrgs: JSON.parse(query.get("orgs") || "[]"),
        selectedRoles: JSON.parse(query.get("roles") || "[]"),
        selectedEnrollmentStatus: query.get("enrollmentStatus") || "All",
        selectedTrainingGroup: query.get("trainingGroup") || ""
      })
    })
      .then((res) => res.json())
      .then((data) => setReportData(data))
      .catch((error) => console.error("Error fetching report data:", error));
  }, [query]);

  return (
    <div>
      {reportData ? <ReportRender reportData={reportData} /> : <p>Loading report...</p>}
    </div>
  );
};

export default ReportView;
