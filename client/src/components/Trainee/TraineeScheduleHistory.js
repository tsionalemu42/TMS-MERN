// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import styled from "styled-components";

// // const TraineeScheduleHistory = ({ phone }) => {
// //   const [traineeHistory, setTraineeHistory] = useState([]);
// //   const [error, setError] = useState(null);
// //   const [loading, setLoading] = useState(false);

// //   useEffect(() => {
// //     const fetchTraineeHistory = async () => {
// //       setError(null);
// //       setTraineeHistory([]);
// //       setLoading(true);

// //       try {
// //         const response = await axios.get(`/api/trainees/phone/${phone}/schedules`);

// //         setTraineeHistory(response.data.traineeHistory);
// //       } catch (err) {
// //         console.error("Error fetching trainee history:", err);
// //         setError(
// //           err.response?.data?.message ||
// //             "Failed to fetch trainee schedule history. Please try again."
// //         );
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     if (phone) fetchTraineeHistory();
// //   }, [phone]);

// //   return (
// //     <Container>
// //       <h2>Trainee Schedule History</h2>
// //       {loading && <p>Loading...</p>}
// //       {error && <Error>{error}</Error>}

// //       {traineeHistory.length > 0 && (
// //         <Table>
// //           <thead>
// //             <tr>
// //               <TableHeader>Full Name</TableHeader>
// //               <TableHeader>Organization</TableHeader>
// //               <TableHeader>Responsibility</TableHeader>
// //               <TableHeader>Schedule Name</TableHeader>
// //               <TableHeader>Role Name</TableHeader>
// //               <TableHeader>Training Type</TableHeader>
// //               <TableHeader>Start Date</TableHeader>
// //               <TableHeader>End Date</TableHeader>
// //               <TableHeader>Schedule Status</TableHeader>
// //               <TableHeader>Status</TableHeader>
// //               <TableHeader>Certificate Status</TableHeader>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {traineeHistory.map((history) => (
// //               <TableRow key={history.enrollmentId}>
// //                 <TableCell>
// //                   {`${history.trainee.firstName} ${history.trainee.middleName} ${history.trainee.lastName}`}
// //                 </TableCell>
// //                 <TableCell>
// //                   {history.jobDetails.length > 0
// //                     ? history.jobDetails.map((job, index) => (
// //                         <div key={index}>
// //                           {job.organization ? job.organization.name : "N/A"}
// //                         </div>
// //                       ))
// //                     : "No Organization"}
// //                 </TableCell>
// //                 <TableCell>
// //                   {history.jobDetails.length > 0
// //                     ? history.jobDetails.map((job, index) => (
// //                         <div key={index}>{job.responsibility || "N/A"}</div>
// //                       ))
// //                     : "No Responsibility"}
// //                 </TableCell>
// //                 <TableCell>{history.scheduleName}</TableCell>
// //                 <TableCell>{history.roleName}</TableCell>
// //                 <TableCell>{history.trainingType}</TableCell>
// //                 <TableCell>
// //                   {new Date(history.startDate).toLocaleDateString()}
// //                 </TableCell>
// //                 <TableCell>
// //                   {new Date(history.endDate).toLocaleDateString()}
// //                 </TableCell>
// //                 <TableCell>{history.scheduleStatus}</TableCell>
// //                 <TableCell>{history.status}</TableCell>
// //                 <TableCell>{history.certificateStatus}</TableCell>
// //               </TableRow>
// //             ))}
// //           </tbody>
// //         </Table>
// //       )}
// //     </Container>
// //   );
// // };

// // Styled components for CSS-in-JS styling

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
//         setTraineeHistory(response.data.traineeHistory);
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
//       {error && <Error>{error}</Error>}

//       {traineeHistory.length > 0 && (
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
//             {traineeHistory.map((history) => (
//               <TableRow key={history.enrollmentId}>
//                 <TableCell>
//                   {`${history.trainee.firstName} ${history.trainee.middleName} ${history.trainee.lastName}`}
//                 </TableCell>
//                 <TableCell>
//                   {history.jobDetails.length > 0
//                     ? history.jobDetails.map((job, index) => (
//                         <div key={index}>
//                           {job.organization ? job.organization.name : "N/A"}
//                         </div>
//                       ))
//                     : "No Organization"}
//                 </TableCell>
//                 <TableCell>
//                   {history.jobDetails.length > 0
//                     ? history.jobDetails.map((job, index) => (
//                         <div key={index}>{job.responsibility || "N/A"}</div>
//                       ))
//                     : "No Responsibility"}
//                 </TableCell>
//                 <TableCell>{history.scheduleName}</TableCell>
//                 <TableCell>{history.roleName}</TableCell>
//                 <TableCell>{history.trainingType}</TableCell>
//                 <TableCell>
//                   {new Date(history.startDate).toLocaleDateString()}
//                 </TableCell>
//                 <TableCell>
//                   {new Date(history.endDate).toLocaleDateString()}
//                 </TableCell>
//                 <TableCell>{history.scheduleStatus}</TableCell>
//                 <TableCell>{history.status}</TableCell>
//                 <TableCell>{history.certificateStatus}</TableCell>
//               </TableRow>
//             ))}
//           </tbody>
//         </Table>
//       )}
//     </Container>
//   );
// };

// const Container = styled.div`
//   margin: 20px;
// `;

// const Error = styled.p`
//   color: red;
//   font-size: 14px;
//   margin-top: 10px;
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
Modal.setAppElement("#root"); // Make sure #root is your root element or adjust as needed

const TraineeScheduleHistory = ({ phone }) => {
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
          `/api/trainees/phone/${phone}/schedules`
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

    if (phone) fetchTraineeHistory();
  }, [phone]);

  return (
    <Container>
      <h2>Trainee Schedule History</h2>
      {loading && <p>Loading...</p>}
      {error && (
        <Error>
          {error} <button onClick={() => setError(null)}>Close</button>
        </Error>
      )}

      {traineeHistory?.length > 0 ? (
        <Table>
          <thead>
            <tr>
              <TableHeader>Full Name</TableHeader>
              <TableHeader>Organization</TableHeader>
              <TableHeader>Responsibility</TableHeader>
              <TableHeader>Schedule Name</TableHeader>
              <TableHeader>Role Name</TableHeader>
              <TableHeader>Training Type</TableHeader>
              <TableHeader>Start Date</TableHeader>
              <TableHeader>End Date</TableHeader>
              <TableHeader>Schedule Status</TableHeader>
              <TableHeader>Status</TableHeader>
              <TableHeader>Certificate Status</TableHeader>
            </tr>
          </thead>
          <tbody>
            {traineeHistory.map((history) => {
              const fullName = `${history.trainee?.firstName || "N/A"} ${
                history.trainee?.middleName || ""
              } ${history.trainee?.lastName || ""}`;

              // Handle job details safely
              const jobDetails = history.jobDetails?.length
                ? history.jobDetails.map((job, index) => (
                    <div key={index}>
                      <div>{job.organization?.name || "No Organization"}</div>
                      <div>{job.responsibility || "No Responsibility"}</div>
                    </div>
                  ))
                : "No Job Details Available";

              return (
                <TableRow key={history.enrollmentId}>
                  <TableCell>{fullName}</TableCell>
                  <TableCell>{jobDetails}</TableCell>
                  <TableCell>{jobDetails}</TableCell>
                  <TableCell>{history.scheduleName || "N/A"}</TableCell>
                  <TableCell>{history.roleName || "N/A"}</TableCell>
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
                  <TableCell>{history.scheduleStatus || "N/A"}</TableCell>
                  <TableCell>{history.status || "N/A"}</TableCell>
                  <TableCell>{history.certificateStatus || "N/A"}</TableCell>
                </TableRow>
              );
            })}
          </tbody>
        </Table>
      ) : (
        !loading && <p>No history available for this trainee.</p>
      )}
    </Container>
  );
};

const Container = styled.div`
  margin: 20px;
`;

const Error = styled.div`
  color: red;
  font-size: 14px;
  margin-top: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
`;

const TableHeader = styled.th`
  padding: 12px;
  text-align: left;
  border: 1px solid #ddd;
  background-color: #f4f4f4;
`;

const TableRow = styled.tr`
  border-bottom: 1px solid #ddd;
`;

const TableCell = styled.td`
  padding: 12px;
  text-align: left;
  border: 1px solid #ddd;
`;

export default TraineeScheduleHistory;
