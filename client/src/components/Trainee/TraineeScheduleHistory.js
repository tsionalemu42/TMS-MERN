// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import styled from "styled-components";
// import Modal from "react-modal";

// // Ensure the app element is set for accessibility
// Modal.setAppElement("#root"); // Make sure #root is your root element or adjust as needed

// const TraineeScheduleHistory = ({ phone }) => {
//   const [traineeHistory, setTraineeHistory] = useState([]);
//   const [error, setError] = useState(null);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     const fetchTraineeHistory = async () => {
//       setError(null);
//       setTraineeHistory([]);
//       setLoading(true);

//       try {
//         const response = await axios.get(
//           `/api/trainees/phone/${phone}/schedules`
//         );
//         setTraineeHistory(response.data?.traineeHistory || []);
//       } catch (err) {
//         console.error("Error fetching trainee history:", err);
//         setError(
//           err.response?.data?.message ||
//             "Failed to fetch trainee schedule history. Please try again."
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (phone) fetchTraineeHistory();
//   }, [phone]);

//   return (
//     <Container>
//       <h2>Trainee Schedule History</h2>
//       {loading && <p>Loading...</p>}
//       {error && (
//         <Error>
//           {error} <button onClick={() => setError(null)}>Close</button>
//         </Error>
//       )}

//       {traineeHistory?.length > 0 ? (
//         <Table>
//           <thead>
//             <tr>
//               <TableHeader>Full Name</TableHeader>
//               <TableHeader>Organization</TableHeader>
//               <TableHeader>Responsibility</TableHeader>
//               <TableHeader>Schedule Name</TableHeader>
//               <TableHeader>Role Name</TableHeader>
//               <TableHeader>Training Type</TableHeader>
//               <TableHeader>Start Date</TableHeader>
//               <TableHeader>End Date</TableHeader>
//               <TableHeader>Schedule Status</TableHeader>
//               <TableHeader>Status</TableHeader>
//               <TableHeader>Certificate Status</TableHeader>
//             </tr>
//           </thead>
//           <tbody>
//             {traineeHistory.map((history) => {
//               const fullName = `${history.trainee?.firstName || "N/A"} ${
//                 history.trainee?.middleName || ""
//               } ${history.trainee?.lastName || ""}`;

//               // Handle job details safely
//               const jobDetails = history.jobDetails?.length
//                 ? history.jobDetails.map((job, index) => (
//                     <div key={index}>
//                       <div>{job.organization?.name || "No Organization"}</div>
//                       <div>{job.responsibility || "No Responsibility"}</div>
//                     </div>
//                   ))
//                 : "No Job Details Available";

//               return (
//                 <TableRow key={history.enrollmentId}>
//                   <TableCell>{fullName}</TableCell>
//                   <TableCell>{jobDetails}</TableCell>
//                   <TableCell>{jobDetails}</TableCell>
//                   <TableCell>{history.scheduleName || "N/A"}</TableCell>
//                   <TableCell>{history.roleName || "N/A"}</TableCell>
//                   <TableCell>{history.trainingType || "N/A"}</TableCell>
//                   <TableCell>
//                     {history.startDate
//                       ? new Date(history.startDate).toLocaleDateString()
//                       : "N/A"}
//                   </TableCell>
//                   <TableCell>
//                     {history.endDate
//                       ? new Date(history.endDate).toLocaleDateString()
//                       : "N/A"}
//                   </TableCell>
//                   <TableCell>{history.scheduleStatus || "N/A"}</TableCell>
//                   <TableCell>{history.status || "N/A"}</TableCell>
//                   <TableCell>{history.certificateStatus || "N/A"}</TableCell>
//                 </TableRow>
//               );
//             })}
//           </tbody>
//         </Table>
//       ) : (
//         !loading && <p>No history available for this trainee.</p>
//       )}
//     </Container>
//   );
// };

// const Container = styled.div`
//   margin: 20px;
// `;

// const Error = styled.div`
//   color: red;
//   font-size: 14px;
//   margin-top: 10px;
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
// `;

// const Table = styled.table`
//   width: 100%;
//   border-collapse: collapse;
//   margin-top: 20px;
// `;

// const TableHeader = styled.th`
//   padding: 12px;
//   text-align: left;
//   border: 1px solid #ddd;
//   background-color: #f4f4f4;
// `;

// const TableRow = styled.tr`
//   border-bottom: 1px solid #ddd;
// `;

// const TableCell = styled.td`
//   padding: 12px;
//   text-align: left;
//   border: 1px solid #ddd;
// `;

// export default TraineeScheduleHistory;

import React, { useEffect, useState } from "react";
import axios from "axios";
import styled from "styled-components";
import Modal from "react-modal";

// Ensure the app element is set for accessibility
Modal.setAppElement("#root");

const TraineeScheduleHistory = ({ traineeId }) => {
  const [traineeHistory, setTraineeHistory] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchTraineeHistory = async () => {
      setError(null);
      setTraineeHistory([]);
      setLoading(true);
      try {
        const response = await axios.get(
          `/api/trainees/schedule-history/${traineeId}`
        );
        setTraineeHistory(response.data?.traineeHistory || []);
      } catch (err) {
        console.error("Error fetching trainee history:", err);
        setError(
          err.response?.data?.message ||
            "Failed to fetch trainee schedule history. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    if (traineeId) fetchTraineeHistory();
  }, [traineeId]);

  return (
    <HistoryContainer>
      {loading && <p>Loading...</p>}
      {error && <Error>{error}</Error>}
      {traineeHistory.length > 0 ? (
        <StyledTable>
          <thead>
            <tr>
              <TableHeader style={{ width: "15%" }}>Full Name</TableHeader>
              <TableHeader style={{ width: "15%" }}>Organization</TableHeader>
              <TableHeader style={{ width: "15%" }}>Responsibility</TableHeader>
              <TableHeader style={{ width: "15%" }}>Schedule Name</TableHeader>
              <TableHeader style={{ width: "10%" }}>Training Type</TableHeader>
              <TableHeader style={{ width: "10%" }}>Start Date</TableHeader>
              <TableHeader style={{ width: "10%" }}>End Date</TableHeader>
              <TableHeader style={{ width: "10%" }}>Status</TableHeader>
            </tr>
          </thead>
          <tbody>
            {traineeHistory.map((history) => {
              const fullName = `${history.trainee?.firstName || "N/A"} ${
                history.trainee?.middleName || ""
              } ${history.trainee?.lastName || ""}`.trim();
              const organization =
                history.jobDetails && history.jobDetails.length > 0
                  ? history.jobDetails[0].organization?.name || "N/A"
                  : "N/A";
              const responsibility =
                history.jobDetails && history.jobDetails.length > 0
                  ? history.jobDetails[0].responsibility || "N/A"
                  : "N/A";

              return (
                <TableRow key={history.enrollmentId}>
                  <TableCell>{fullName}</TableCell>
                  <TableCell>{organization}</TableCell>
                  <TableCell>{responsibility}</TableCell>
                  <TableCell>{history.scheduleName || "N/A"}</TableCell>
                  <TableCell>{history.trainingType || "N/A"}</TableCell>
                  <TableCell>
                    {history.startDate
                      ? new Date(history.startDate).toLocaleDateString()
                      : "N/A"}
                  </TableCell>
                  <TableCell>
                    {history.endDate
                      ? new Date(history.endDate).toLocaleDateString()
                      : "N/A"}
                  </TableCell>
                  <TableCell>{history.status || "N/A"}</TableCell>
                </TableRow>
              );
            })}
          </tbody>
        </StyledTable>
      ) : (
        !loading && <p>No history available.</p>
      )}
    </HistoryContainer>
  );
};

const HistoryContainer = styled.div`
  padding: 20px;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed; /* Force fixed layout for consistent column widths */
`;

const TableHeader = styled.th`
  padding: 10px;
  border: 1px solid #ddd;
  background-color: #f4f4f4;
  text-align: left;
`;

const TableRow = styled.tr`
  border-bottom: 1px solid #ddd;
`;

const TableCell = styled.td`
  padding: 10px;
  border: 1px solid #ddd;
  text-align: left;
`;

const Error = styled.div`
  color: red;
  margin-top: 10px;
`;

export default TraineeScheduleHistory;
