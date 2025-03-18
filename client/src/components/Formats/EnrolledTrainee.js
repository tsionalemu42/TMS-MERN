// import React, { useState, useEffect } from "react";
// import { Table, Spinner, Alert } from "react-bootstrap";
// import axios from "axios";

// const EnrolledTrainee = ({ schedule_id, scheduleDetails }) => {
//   const [trainees, setTrainees] = useState([]);
//   const [trainingLocation, setTrainingLocation] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const { title, startDate, endDate, roleName, trainerName, room } =
//     scheduleDetails || {};

//   // Helper to safely render a value as string
//   const renderValue = (value) => {
//     if (typeof value === "object" && value !== null) {
//       if (value.en) return value.en;
//       return JSON.stringify(value);
//     }
//     return value;
//   };

//   useEffect(() => {
//     if (!schedule_id) return;

//     const fetchReport = async () => {
//       try {
//         setLoading(true);
//         const response = await axios.get(
//           `/api/enrollments/enrolled-report/${schedule_id}`
//         );
//         console.log("API Response:", response.data);
//         if (response.data.success) {
//           setTrainees(response.data.data);
//         } else {
//           setError("Failed to fetch data.");
//         }
//       } catch (err) {
//         console.error(err);
//         setError("Error fetching report. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchReport();
//   }, [schedule_id]);

//   // Group trainees by organization (sorted by organization name)
//   const getGroupedRows = () => {
//     // Clone and sort trainees by organization name (English)
//     const sortedTrainees = trainees.slice().sort((a, b) => {
//       const orgA = (a.organization?.name_eng || "").toLowerCase();
//       const orgB = (b.organization?.name_eng || "").toLowerCase();
//       return orgA < orgB ? -1 : orgA > orgB ? 1 : 0;
//     });

//     const rows = [];
//     let i = 0;
//     let overallIndex = 1;
//     while (i < sortedTrainees.length) {
//       const trainee = sortedTrainees[i];
//       const orgName = trainee.organization?.name_eng || "Unknown";
//       // Count how many consecutive trainees share the same organization
//       let groupCount = 1;
//       let j = i + 1;
//       while (j < sortedTrainees.length) {
//         const nextOrg = sortedTrainees[j].organization?.name_eng || "Unknown";
//         if (nextOrg === orgName) {
//           groupCount++;
//           j++;
//         } else {
//           break;
//         }
//       }
//       // For each trainee in the group, create a row.
//       for (let k = i; k < j; k++) {
//         const currentTrainee = sortedTrainees[k];
//         rows.push(
//           <tr key={currentTrainee.trainee_id}>
//             <td>{overallIndex++}</td>
//             <td>{renderValue(currentTrainee.full_name)}</td>
//             {k === i ? (
//               <td rowSpan={groupCount}>
//                 {renderValue(currentTrainee.organization?.name_eng)}
//               </td>
//             ) : null}
//             <td>{currentTrainee.remark || ""}</td>
//           </tr>
//         );
//       }
//       i = j;
//     }
//     return rows;
//   };

//   return (
//     <div className="container mt-4">
//       {/* Training Schedule Details Header */}
//       <div
//         className="mb-4 p-3"
//         style={{
//           border: "1px solid #ccc",
//           borderRadius: "4px",
//           backgroundColor: "#f8f9fa",
//         }}
//       >
//         <div className="text-center">
//           <h5>
//             <strong>MoF-Ibex/Ifmis Project Office</strong>
//           </h5>
//           <h6>
//             <strong> የሰልጣኞች ስም ዝርዝር/Trainee List</strong>
//           </h6>
//         </div>

//         <p>
//           <strong>የስልጠናው አይነት:</strong> {roleName || ""}
//         </p>
//         <p>
//           <strong>የስልጠና ቦታ:</strong> {trainingLocation || "N/A"}
//         </p>
//         <p>
//           <strong>አሰልጣኝ :</strong> {trainerName}
//         </p>
//         <p>
//           <strong>የስልጠና ቀን:</strong>{" "}
//           {startDate && endDate
//             ? `${new Date(startDate).toLocaleDateString()} - ${new Date(
//                 endDate
//               ).toLocaleDateString()}`
//             : ""}
//         </p>
//       </div>

//       {loading && <Spinner animation="border" />}
//       {error && <Alert variant="danger">{error}</Alert>}
//       {!loading && !error && trainees.length === 0 && (
//         <Alert variant="info">
//           No enrolled trainees found for this schedule.
//         </Alert>
//       )}

//       {!loading && trainees.length > 0 && (
//         <Table bordered hover responsive>
//           <thead>
//             <tr>
//               <th>#</th>
//               <th>ስም / Name</th>
//               <th>መስሪያቤት / Organization</th>
//               <th>መግለጫ / Remark</th>
//             </tr>
//           </thead>
//           <tbody>{getGroupedRows()}</tbody>
//         </Table>
//       )}
//     </div>
//   );
// };

// export default EnrolledTrainee;

import React, { useState, useEffect } from "react";
import { Table, Spinner, Alert } from "react-bootstrap";
import axios from "axios";

const EnrolledTrainee = ({ schedule_id, scheduleDetails }) => {
  const [trainees, setTrainees] = useState([]);
  const [trainingLocation, setTrainingLocation] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { title, startDate, endDate, roleName, trainerName, room } =
    scheduleDetails || {};

  // Helper to safely render a value as string
  const renderValue = (value) => {
    if (typeof value === "object" && value !== null) {
      if (value.en) return value.en;
      return JSON.stringify(value);
    }
    return value;
  };

  useEffect(() => {
    if (!schedule_id) return;

    const fetchReport = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `/api/enrollments/enrolled-report/${schedule_id}`
        );
        console.log("API Response:", response.data);
        if (response.data.success) {
          setTrainees(response.data.data);
        } else {
          setError("Failed to fetch data.");
        }
      } catch (err) {
        console.error(err);
        setError("Error fetching report. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [schedule_id]);

  // Group trainees by organization (sorted by organization name)
  const getGroupedRows = () => {
    // Clone and sort trainees by organization name (English)
    const sortedTrainees = trainees.slice().sort((a, b) => {
      const orgA = (a.organization?.name_eng || "").toLowerCase();
      const orgB = (b.organization?.name_eng || "").toLowerCase();
      return orgA < orgB ? -1 : orgA > orgB ? 1 : 0;
    });

    const rows = [];
    let i = 0;
    let overallIndex = 1;
    while (i < sortedTrainees.length) {
      const trainee = sortedTrainees[i];
      const orgName = trainee.organization?.name_eng || "Unknown";
      // Count how many consecutive trainees share the same organization
      let groupCount = 1;
      let j = i + 1;
      while (j < sortedTrainees.length) {
        const nextOrg = sortedTrainees[j].organization?.name_eng || "Unknown";
        if (nextOrg === orgName) {
          groupCount++;
          j++;
        } else {
          break;
        }
      }
      // For each trainee in the group, create a row.
      for (let k = i; k < j; k++) {
        const currentTrainee = sortedTrainees[k];
        rows.push(
          <tr key={currentTrainee.trainee_id}>
            <td>{overallIndex++}</td>
            <td>{renderValue(currentTrainee.full_name)}</td>
            {k === i ? (
              <td rowSpan={groupCount}>
                {renderValue(currentTrainee.organization?.name_eng)}
              </td>
            ) : null}
            <td>{currentTrainee.remark || ""}</td>
          </tr>
        );
      }
      i = j;
    }
    return rows;
  };

  return (
    <div className="container mt-4">
      {/* Training Schedule Details Header */}
      <div
        className="mb-4 p-3"
        style={{
          border: "1px solid #ccc",
          borderRadius: "4px",
          backgroundColor: "#f8f9fa",
        }}
      >
        <div className="text-center">
          <h5>
            <strong>MoF-Ibex/Ifmis Project Office</strong>
          </h5>
          <h6>
            <strong> የሰልጣኞች ስም ዝርዝር/Trainee List</strong>
          </h6>
        </div>

        <p>
          <strong>የስልጠናው አይነት:</strong> {roleName || ""}
        </p>
        <p>
          <strong>የስልጠና ቦታ:</strong> {trainingLocation || "N/A"}
        </p>
        <p>
          <strong>አሰልጣኝ :</strong> {trainerName}
        </p>
        <p>
          <strong>የስልጠና ቀን:</strong>{" "}
          {startDate && endDate
            ? `${new Date(startDate).toLocaleDateString()} - ${new Date(
                endDate
              ).toLocaleDateString()}`
            : ""}
        </p>
      </div>

      {loading && <Spinner animation="border" />}
      {error && <Alert variant="danger">{error}</Alert>}
      {!loading && !error && trainees.length === 0 && (
        <Alert variant="info">
          No enrolled trainees found for this schedule.
        </Alert>
      )}

      {!loading && trainees.length > 0 && (
        <Table bordered hover responsive>
          <thead>
            <tr>
              <th>#</th>
              <th>ስም / Name</th>
              <th>መስሪያቤት / Organization</th>
              <th>መግለጫ / Remark</th>
            </tr>
          </thead>
          <tbody>{getGroupedRows()}</tbody>
        </Table>
      )}
    </div>
  );
};

export default EnrolledTrainee;
