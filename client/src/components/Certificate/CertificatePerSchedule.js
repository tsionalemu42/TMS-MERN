// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import ScheduleStartCompleted from "../Schedule/ScheduleStartCompleted";

// const CertificatePerSchedule = () => {
//   const [selectedSchedule, setSelectedSchedule] = useState(null);
//   const [certificateData, setCertificateData] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // Fetch certificate data when a schedule is selected
//   useEffect(() => {
//     if (selectedSchedule && selectedSchedule._id) {
//       const fetchCertificateData = async () => {
//         setLoading(true);
//         setError(null);
//         try {
//           const response = await axios.get(
//             `/api/enrollments/completed-trainee/${selectedSchedule._id}`
//           );

//           // If the API returns an error message, show it
//           if (response.data.message) {
//             setError(response.data.message);
//             setCertificateData(null);
//           } else {
//             setCertificateData(response.data);
//           }
//         } catch (err) {
//           console.error("Error fetching certificate data:", err);
//           if (err.response && err.response.data && err.response.data.message) {
//             setError(err.response.data.message);
//           } else {
//             setError("An error occurred while fetching data.");
//           }
//         } finally {
//           setLoading(false);
//         }
//       };

//       fetchCertificateData();
//     }
//   }, [selectedSchedule]);

//   useEffect(() => {
//     if (certificateData) {
//       console.log("Certificate Data:", certificateData);
//     }
//   }, [certificateData]);

//   // Callback for schedule selection from ScheduleStartCompleted component
//   const handleScheduleSelect = (schedule) => {
//     setSelectedSchedule(schedule);
//     setCertificateData(null);
//   };

//   return (
//     <div className="container p-2">
//       <ScheduleStartCompleted onScheduleSelect={handleScheduleSelect} />

//       {loading && <p>Loading certificate data...</p>}
//       {error && <p className="text-danger">{error}</p>}

//       {certificateData && (
//         <div className="mt-3">
//           <h4 className="mt-4">Completed Trainees</h4>
//           {certificateData.completedTrainees.length === 0 ? (
//             <p>No completed trainees found.</p>
//           ) : (
//             <table className="table table-striped">
//               <thead>
//                 <tr>
//                   <th>No</th>
//                   <th>Full Name</th>
//                   <th>Organization</th>
//                   <th>Phone</th>
//                   <th>Status</th>
//                   <th>Issued Date</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {certificateData.completedTrainees.map((trainee, index) => (
//                   <tr key={trainee.traineeId}>
//                     <td>{index + 1}</td>
//                     <td>{trainee.fullName}</td>
//                     <td>{trainee.organization}</td>
//                     <td>{trainee.phone}</td>
//                     <td>
//                       {trainee.certificate_status === "Issued" ? (
//                         <>
//                           <a
//                             href={`/certificates/${trainee.traineeId}`}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                           >
//                             View Certificate
//                           </a>
//                         </>
//                       ) : (
//                         trainee.certificate_status
//                       )}
//                     </td>
//                     <td>
//                       {trainee.approved_date
//                         ? new Date(trainee.approved_date).toLocaleDateString()
//                         : "N/A"}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default CertificatePerSchedule;

import React, { useState, useEffect } from "react";
import axios from "axios";
import ScheduleStartCompleted from "../Schedule/ScheduleStartCompleted";

const CertificatePerSchedule = () => {
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [certificateData, setCertificateData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch certificate data when a schedule is selected
  useEffect(() => {
    if (selectedSchedule && selectedSchedule._id) {
      const fetchCertificateData = async () => {
        setLoading(true);
        setError(null);
        try {
          const response = await axios.get(
            `/api/enrollments/completed-trainee/${selectedSchedule._id}`
          );

          // If the API returns an error message, show it
          if (response.data.message) {
            setError(response.data.message);
            setCertificateData(null);
          } else {
            setCertificateData(response.data);
          }
        } catch (err) {
          console.error("Error fetching certificate data:", err);
          if (err.response && err.response.data && err.response.data.message) {
            setError(err.response.data.message);
          } else {
            setError("An error occurred while fetching data.");
          }
        } finally {
          setLoading(false);
        }
      };

      fetchCertificateData();
    }
  }, [selectedSchedule]);

  useEffect(() => {
    if (certificateData) {
      console.log("Certificate Data:", certificateData);
    }
  }, [certificateData]);

  // Callback for schedule selection from ScheduleStartCompleted component
  const handleScheduleSelect = (schedule) => {
    setSelectedSchedule(schedule);
    setCertificateData(null);
  };

  return (
    <div className="container p-2">
      <ScheduleStartCompleted onScheduleSelect={handleScheduleSelect} />

      {loading && <p>Loading certificate data...</p>}
      {error && <p className="text-danger">{error}</p>}

      {certificateData && (
        <div className="mt-3">
          <h4 className="mt-4">Completed Trainees</h4>
          {certificateData.completedTrainees.length === 0 ? (
            <p>No completed trainees found.</p>
          ) : (
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Full Name</th>
                  <th>Organization</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Issued Date</th>
                </tr>
              </thead>
              <tbody>
                {certificateData.completedTrainees.map((trainee, index) => (
                  <tr key={trainee.traineeId}>
                    <td>{index + 1}</td>
                    <td>{trainee.fullName}</td>
                    <td>{trainee.organization}</td>
                    <td>{trainee.phone}</td>
                    <td>
                      {trainee.certificate_status === "Issued" ? (
                        <>
                          <a
                            href={`http://localhost:5000/api/certificate/pdf/${trainee.traineeId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View Certificate
                          </a>
                        </>
                      ) : (
                        trainee.certificate_status
                      )}
                    </td>
                    <td>
                      {trainee.approved_date
                        ? new Date(trainee.approved_date).toLocaleDateString()
                        : "N/A"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};

export default CertificatePerSchedule;
