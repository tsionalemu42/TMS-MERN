// import React from "react";
// import ReportConsolidate from "../../components/Report/ReportConsolidate";

// const ConsolidateYearPage = () => {
//   return (
//     <div
//       style={{
//         padding: "20px",
//         backgroundColor: "#f0f4f8",
//         minHeight: "100vh",
//       }}
//     >
//       <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
//         Consolidated Report
//       </h1>
//       <ReportConsolidate />
//     </div>
//   );
// };

// export default ConsolidateYearPage;

import React from "react";
import ReportConsolidate from "../../components/Report/ReportConsolidate";
import {  FaFileExcel, FaFilePdf } from "react-icons/fa";

const ConsolidateYearPage = () => {
  const handleExportToExcel = () => {
    // Call the Excel export function from ReportConsolidate
    document.getElementById("export-excel-btn").click();
  };

  const handleExportToPDF = () => {
    // Call the PDF export function from ReportConsolidate
    document.getElementById("export-pdf-btn").click();
  };

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#f0f4f8",
        minHeight: "100vh",
        fontFamily: "'Roboto', sans-serif",
      }}
    >
    

      {/* Export Buttons */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto 20px auto",
          display: "flex",
          justifyContent: "flex-end",
          gap: "10px",
        }}
      ></div>

      {/* Report Card */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          backgroundColor: "#fff",
          borderRadius: "8px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
          padding: "20px",
        }}
      >
        <ReportConsolidate />
      </div>

      {/* Footer */}
      <footer
        style={{
          textAlign: "center",
          marginTop: "30px",
          fontSize: "14px",
          color: "#6c757d",
        }}
      >
        &copy; {new Date().getFullYear()} Your Company Name. All Rights
        Reserved.
      </footer>
    </div>
  );
};

export default ConsolidateYearPage;
