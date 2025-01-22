// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const ReportTable = ({ startDate, endDate }) => {
//   const [reportData, setReportData] = useState([]); // Initialize as an empty array
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchReport = async () => {
//       try {
//         setLoading(true);
//         const { data } = await axios.get("http://localhost:5000/api/reports", {
//           params: { startDate, endDate },
//         });
//         setReportData(data || []); // Ensure `data` is an array or default to an empty array
//         setLoading(false);
//       } catch (err) {
//         setError("Failed to fetch report data");
//         setReportData([]); // Reset data to an empty array on error
//         setLoading(false);
//       }
//     };

//     fetchReport();
//   }, [startDate, endDate]);

//   if (loading) return <p>Loading...</p>;
//   if (error) return <p>{error}</p>;

//   return (
//     <div style={{ overflowX: "auto" }}>
//       <table style={{ width: "100%", borderCollapse: "collapse" }}>
//         {/* Table Headers */}
//         <thead>
//           <tr style={{ backgroundColor: "#007bff", color: "#fff" }}>
//             <th style={{ padding: "10px", border: "1px solid #ddd" }}>
//               Budget Year
//             </th>
//             <th colSpan="3" style={{ border: "1px solid #ddd" }}>
//               Budget
//             </th>
//             {/* Add other column headers here */}
//           </tr>
//           <tr style={{ backgroundColor: "#e7f3ff" }}>
//             <th style={{ border: "1px solid #ddd" }}></th>
//             {Array(12)
//               .fill(["Male", "Female", "Total"])
//               .flat()
//               .map((header, index) => (
//                 <th key={index} style={{ border: "1px solid #ddd" }}>
//                   {header}
//                 </th>
//               ))}
//           </tr>
//         </thead>

//         {/* Table Body */}
//         <tbody>
//           {reportData.length > 0 ? (
//             reportData.map((row, index) => (
//               <tr key={index}>
//                 <td style={{ border: "1px solid #ddd", padding: "10px" }}>
//                   {row.budget_year}
//                 </td>
//                 {/* Dynamically add other data cells */}
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="15" style={{ textAlign: "center", padding: "10px" }}>
//                 No data available for the selected date range.
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default ReportTable;

import React, { useEffect, useState } from "react";
import axios from "axios";

const ReportSchedule = ({ startDate, endDate, trainingType, roleId }) => {
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(
          "http://localhost:5000/api/generateReport",
          {
            params: { startDate, endDate, trainingType, roleId },
          }
        );
        setReportData(data || []);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch report data");
        setReportData([]);
        setLoading(false);
      }
    };

    fetchReport();
  }, [startDate, endDate, trainingType, roleId]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ overflowX: "auto" }}>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Schedule Name</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Training Type</th>
            <th>Trainee Count</th>
          </tr>
        </thead>
        <tbody>
          {reportData.length > 0 ? (
            reportData.map((row, index) => (
              <tr key={index}>
                <td>{row.schedule_name}</td>
                <td>{new Date(row.start_date).toLocaleDateString()}</td>
                <td>{new Date(row.end_date).toLocaleDateString()}</td>
                <td>{row.training_type}</td>
                <td>{row.trainees.length}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No data available for the selected filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ReportSchedule;
