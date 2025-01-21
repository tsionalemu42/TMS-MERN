import React from "react";
import ReportConsolidate from "../../components/Report/ReportConsolidate";

const ConsolidateYearPage = () => {
  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#f0f4f8",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Consolidated Report
      </h1>
      <ReportConsolidate />
    </div>
  );
};

export default ConsolidateYearPage;
