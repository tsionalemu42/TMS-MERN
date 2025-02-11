
// import React, { useState } from "react";
// import { FaPrint, FaFileExcel, FaFilePdf } from "react-icons/fa";
// import jsPDF from "jspdf";
// import "jspdf-autotable";
// import * as XLSX from "xlsx";

// const ReportConsolidatePB = ({ report, roles }) => {
//   const [entriesPerPage, setEntriesPerPage] = useState(10);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [filter, setFilter] = useState("");

//   const filteredReport = report.filter((row) =>
//     row.publicBody.toLowerCase().includes(filter.toLowerCase())
//   );

//   const totalPages = Math.ceil(filteredReport.length / entriesPerPage);
//   const startIndex = (currentPage - 1) * entriesPerPage;
//   const paginatedData = filteredReport.slice(startIndex, startIndex + entriesPerPage);

//   const handleNext = () => {
//     if (currentPage < totalPages) setCurrentPage(currentPage + 1);
//   };

//   const handlePrev = () => {
//     if (currentPage > 1) setCurrentPage(currentPage - 1);
//   };

//   const exportToPDF = () => {
//     const doc = new jsPDF();
//     doc.text("Training Report", 14, 10);
//     doc.autoTable({ html: "#report-table" });
//     doc.save("report.pdf");
//   };

//   const exportToExcel = () => {
//     const ws = XLSX.utils.json_to_sheet(report);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Report");
//     XLSX.writeFile(wb, "report.xlsx");
//   };

//   return (
//     <div>
//       <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
//         <div>
//           Show
//           <select
//             value={entriesPerPage}
//             onChange={(e) => setEntriesPerPage(Number(e.target.value))}
//             style={{ margin: "0 5px" }}
//           >
//             {[10, 20, 50, 100].map((size) => (
//               <option key={size} value={size}>
//                 {size}
//               </option>
//             ))}
//           </select>
//           entries
//         </div>
//         <div>
//           <FaPrint onClick={window.print} style={{ cursor: "pointer", margin: "0 10px" }} />
//           <FaFileExcel onClick={exportToExcel} style={{ cursor: "pointer", margin: "0 10px" }} />
//           <FaFilePdf onClick={exportToPDF} style={{ cursor: "pointer", margin: "0 10px" }} />
//         </div>
//       </div>

//       <input
//         type="text"
//         placeholder="Filter by Public Body"
//         value={filter}
//         onChange={(e) => setFilter(e.target.value)}
//         style={{ marginBottom: "10px", padding: "5px", width: "100%" }}
//       />

//       <table id="report-table" border="1" style={{ borderCollapse: "collapse", width: "100%", textAlign: "center" }}>
//         <thead>
//           <tr>
//             <th rowSpan="2">Public Body</th>
//             {roles.map((role) => (
//               <th key={role} colSpan="3" style={{ textAlign: "center" }}>{role}</th>
//             ))}
//           </tr>
//           <tr>
//             {roles.map(() => (
//               <>
//                 <th>Male</th>
//                 <th>Female</th>
//                 <th>Total</th>
//               </>
//             ))}
//           </tr>
//         </thead>
//         <tbody>
//           {paginatedData.map((row, index) => (
//             <tr key={index}>
//               <td>{row.publicBody}</td>
//               {roles.map((role) => (
//                 <>
//                   <td>{row[role]?.Male || 0}</td>
//                   <td>{row[role]?.Female || 0}</td>
//                   <td>{row[role]?.Total || 0}</td>
//                 </>
//               ))}
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <div style={{ display: "flex", justifyContent: "space-between", marginTop: "10px" }}>
//         <button onClick={handlePrev} disabled={currentPage === 1}>Previous</button>
//         <span>Page {currentPage} of {totalPages}</span>
//         <button onClick={handleNext} disabled={currentPage === totalPages}>Next</button>
//       </div>
//     </div>
//   );
// };

// export default ReportConsolidatePB;

import React, { useState } from "react";
import { FaPrint, FaFileExcel, FaFilePdf } from "react-icons/fa";
import jsPDF from "jspdf";
import "jspdf-autotable";
import * as XLSX from "xlsx";

const ReportConsolidatePB = ({ report, roles }) => {
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [filter, setFilter] = useState("");

  // Handle undefined data gracefully
  if (!report || !Array.isArray(report)) {
    return <p>Loading or no data available...</p>;
  }

  if (report.length === 0) {
    return <p>No schedules found for the selected year.</p>;
  }

  const filteredReport = report.filter((row) =>
    row.publicBody.toLowerCase().includes(filter.toLowerCase())
  );

  const totalPages = Math.ceil(filteredReport.length / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const paginatedData = filteredReport.slice(startIndex, startIndex + entriesPerPage);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const printTable = () => {
    const printContent = document.getElementById('report-table');
    const printWindow = window.open('', '', 'height=800,width=1200');
    printWindow.document.write('<html><head><title>Consolidated Report by Public Body</title></head><body>');
    printWindow.document.write(printContent.outerHTML);
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.print();
  };
  
  const exportToPDF = () => {
    const doc = new jsPDF();
    doc.text("Consolidated Report by Public Body", 50, 10);
    doc.autoTable({ html: "#report-table" });
    doc.save("report.pdf");
  };

  const exportToExcel = () => {
    // Flatten the data so that the Male, Female, and Total values are directly accessible
    const flattenedData = paginatedData.map((row) => {
      const flattenedRow = { publicBody: row.publicBody };
      roles.forEach((role) => {
        flattenedRow[`${role}_Male`] = row[role]?.Male || 0;
        flattenedRow[`${role}_Female`] = row[role]?.Female || 0;
        flattenedRow[`${role}_Total`] = row[role]?.Total || 0;
      });
      return flattenedRow;
    });
  
    const ws = XLSX.utils.json_to_sheet(flattenedData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Report");
    XLSX.writeFile(wb, "report.xlsx");
  };
  

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
        <div>
          Show
          <select
            value={entriesPerPage}
            onChange={(e) => setEntriesPerPage(Number(e.target.value))}
            style={{ margin: "0 5px" }}
          >
            {[10, 20, 50, 100].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          entries
        </div>
        <div>
          {/* <FaPrint onClick={window.print} style={{ cursor: "pointer", margin: "0 10px" } } /> */}
          <FaPrint onClick={printTable} style={{ cursor: "pointer", margin: "0 10px" }} />

          <FaFileExcel onClick={exportToExcel} style={{ cursor: "pointer", margin: "0 10px" }} />
          <FaFilePdf onClick={exportToPDF} style={{ cursor: "pointer", margin: "0 10px" }} />
        </div>
      </div>

      <input
        type="text"
        placeholder="Filter by Public Body"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{ marginBottom: "10px", padding: "5px", width: "100%" }}
      />

      <table id="report-table" border="1" style={{ borderCollapse: "collapse", width: "100%", textAlign: "center" }}>
        <thead>
          <tr>
            <th rowSpan="2">Public Body</th>
            {roles?.length > 0 &&
              roles.map((role) => (
                <th key={role} colSpan="3" style={{ textAlign: "center" }}>
                  {role}
                </th>
              ))}
          </tr>
          <tr>
            {roles?.length > 0 &&
              roles.map(() => (
                <React.Fragment key={Math.random()}>
                  <th>Male</th>
                  <th>Female</th>
                  <th>Total</th>
                </React.Fragment>
              ))}
          </tr>
        </thead>
        <tbody>
          {paginatedData.length > 0 ? (
            paginatedData.map((row, index) => (
              <tr key={index}>
                <td>{row.publicBody}</td>
                {roles.map((role) => (
                  <React.Fragment key={role}>
                    <td>{row[role]?.Male || 0}</td>
                    <td>{row[role]?.Female || 0}</td>
                    <td>{row[role]?.Total || 0}</td>
                  </React.Fragment>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={roles.length * 3 + 1}>No data available for this year.</td>
            </tr>
          )}
        </tbody>
      </table>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "10px" }}>
        <button onClick={handlePrev} disabled={currentPage === 1}>
          Previous
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button onClick={handleNext} disabled={currentPage === totalPages}>
          Next
        </button>
      </div>
    </div>
  );
};

export default ReportConsolidatePB;

