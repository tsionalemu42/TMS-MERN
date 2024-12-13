// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const EnrollmentForm = ({ scheduleId }) => {
//   const [eligibleTrainees, setEligibleTrainees] = useState([]);
//   const [selectedTrainees, setSelectedTrainees] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [error, setError] = useState(null);

//   // Fetch eligible trainees when scheduleId changes
//   useEffect(() => {
//     const fetchEligibleTrainees = async () => {
//       setIsLoading(true);
//       try {
//         const response = await axios.get(
//           `/api/enrollments/${scheduleId}/eligible-trainees`
//         );
//         if (Array.isArray(response.data)) {
//           setEligibleTrainees(response.data);
//         } else {
//           throw new Error("Invalid response format");
//         }
//       } catch (err) {
//         console.error("Error fetching eligible trainees:", err);
//         setError("Failed to fetch eligible trainees.");
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     if (scheduleId) {
//       fetchEligibleTrainees();
//     }
//   }, [scheduleId]);

//   // Handle trainee selection
//   const handleCheckboxChange = (trainee) => {
//     setSelectedTrainees((prevSelected) =>
//       prevSelected.some((t) => t.trainee_id === trainee.trainee_id)
//         ? prevSelected.filter((t) => t.trainee_id !== trainee.trainee_id)
//         : [...prevSelected, trainee]
//     );
//   };

//   // Handle "Check All" checkbox
//   const handleCheckAll = (e) => {
//     if (e.target.checked) {
//       setSelectedTrainees(eligibleTrainees);
//     } else {
//       setSelectedTrainees([]);
//     }
//   };

//   // Handle enrollment submission
//   const handleEnroll = async (e) => {
//     e.preventDefault();
//     if (selectedTrainees.length === 0) {
//       setError("Please select at least one trainee to enroll.");
//       return;
//     }

//     const payload = {
//       schedule_id: scheduleId,
//       requests: selectedTrainees.reduce((acc, trainee) => {
//         const existingRequest = acc.find(
//           (req) => req.request_id === trainee.request_id
//         );
//         if (existingRequest) {
//           existingRequest.trainees.push({
//             trainee_id: trainee.trainee_id,
//             status: trainee.status || "Enrolled",
//             certificate_status: trainee.certificate_status || "Not Issued",
//           });
//         } else {
//           acc.push({
//             request_id: trainee.request_id,
//             trainees: [
//               {
//                 trainee_id: trainee.trainee_id,
//                 status: trainee.status || "Enrolled",
//                 certificate_status: trainee.certificate_status || "Not Issued",
//               },
//             ],
//           });
//         }
//         return acc;
//       }, []),
//     };

//     setIsSubmitting(true);
//     try {
//       const response = await axios.post(`/api/enrollments`, payload);
//       alert(response.data.message || "Trainees enrolled successfully!");
//       setSelectedTrainees([]);
//       setEligibleTrainees((prev) =>
//         prev.filter(
//           (trainee) =>
//             !selectedTrainees.some(
//               (selected) => selected.trainee_id === trainee.trainee_id
//             )
//         )
//       );
//       setError(null);
//     } catch (err) {
//       console.error("Error enrolling trainees:", err);
//       setError("Failed to enroll trainees. Please try again.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <div className="container my-4">
//       {error && <div className="alert alert-danger">{error}</div>}

//       {isLoading ? (
//         <div className="text-center my-4">
//           <div className="spinner-border text-primary" role="status">
//             <span className="visually-hidden">Loading...</span>
//           </div>
//         </div>
//       ) : eligibleTrainees.length > 0 ? (
//         <form onSubmit={handleEnroll}>
//           <p>
//             Selected Trainees: <strong>{selectedTrainees.length}</strong>
//           </p>
//           <table className="table table-bordered table-striped">
//             <thead>
//               <tr>
//                 <th>
//                   <input
//                     type="checkbox"
//                     onChange={handleCheckAll}
//                     checked={
//                       eligibleTrainees.length > 0 &&
//                       selectedTrainees.length === eligibleTrainees.length
//                     }
//                   />
//                 </th>
//                 <th>Full Name</th>
//                 <th>Organization</th>
//                 <th>Phone</th>
//                 <th>Request Date</th>
//               </tr>
//             </thead>
//             <tbody>
//               {eligibleTrainees.map((trainee) => (
//                 <tr key={trainee.trainee_id}>
//                   <td>
//                     <input
//                       type="checkbox"
//                       checked={selectedTrainees.some(
//                         (t) => t.trainee_id === trainee.trainee_id
//                       )}
//                       onChange={() => handleCheckboxChange(trainee)}
//                     />
//                   </td>
//                   <td>{trainee.full_name}</td>
//                   <td>{trainee.organization || "N/A"}</td>
//                   <td>{trainee.phone}</td>
//                   <td>
//                     {trainee.request_date
//                       ? new Date(trainee.request_date).toLocaleDateString()
//                       : "N/A"}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//           <div className="text-end">
//             <button
//               type="submit"
//               className="btn btn-primary"
//               disabled={isSubmitting}
//             >
//               {isSubmitting ? (
//                 <>
//                   <span
//                     className="spinner-border spinner-border-sm me-2"
//                     role="status"
//                   ></span>
//                   Assigning...
//                 </>
//               ) : (
//                 "Assign"
//               )}
//             </button>
//           </div>
//         </form>
//       ) : (
//         <div className="alert alert-info">No eligible trainees found.</div>
//       )}
//     </div>
//   );
// };

// export default EnrollmentForm;

import React, { useEffect, useState } from "react";
import axios from "axios";

const EnrollmentForm = ({ scheduleId, onEnrollSuccess }) => {
  const [eligibleTrainees, setEligibleTrainees] = useState([]);
  const [selectedTrainees, setSelectedTrainees] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // Fetch eligible trainees when scheduleId changes
  useEffect(() => {
    const fetchEligibleTrainees = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(
          `/api/enrollments/${scheduleId}/eligible-trainees`
        );
        setEligibleTrainees(response.data || []);
      } catch (err) {
        console.error("Error fetching eligible trainees:", err);
        setError("Failed to fetch eligible trainees.");
      } finally {
        setIsLoading(false);
      }
    };

    if (scheduleId) {
      fetchEligibleTrainees();
    }
  }, [scheduleId]);

  // Handle trainee selection
  const handleCheckboxChange = (trainee) => {
    setSelectedTrainees((prevSelected) =>
      prevSelected.some((t) => t.trainee_id === trainee.trainee_id)
        ? prevSelected.filter((t) => t.trainee_id !== trainee.trainee_id)
        : [...prevSelected, trainee]
    );
  };

  // Handle "Check All" checkbox
  const handleCheckAll = (e) => {
    if (e.target.checked) {
      setSelectedTrainees(eligibleTrainees);
    } else {
      setSelectedTrainees([]);
    }
  };

  // Handle enrollment submission
  const handleEnroll = async (e) => {
    e.preventDefault();
    if (selectedTrainees.length === 0) {
      setError("Please select at least one trainee to enroll.");
      return;
    }

    const payload = {
      schedule_id: scheduleId,
      requests: selectedTrainees.reduce((acc, trainee) => {
        const existingRequest = acc.find(
          (req) => req.request_id === trainee.request_id
        );
        if (existingRequest) {
          existingRequest.trainees.push({
            trainee_id: trainee.trainee_id,
            status: trainee.status || "Enrolled",
            certificate_status: trainee.certificate_status || "Not Issued",
          });
        } else {
          acc.push({
            request_id: trainee.request_id,
            trainees: [
              {
                trainee_id: trainee.trainee_id,
                status: trainee.status || "Enrolled",
                certificate_status: trainee.certificate_status || "Not Issued",
              },
            ],
          });
        }
        return acc;
      }, []),
    };

    setIsSubmitting(true);
    try {
      const response = await axios.post(`/api/enrollments`, payload);
      alert(response.data.message || "Trainees enrolled successfully!");
      setSelectedTrainees([]);

      // Notify the parent component to update enrolled/unenrolled lists
      if (onEnrollSuccess) {
        onEnrollSuccess(selectedTrainees);
      }

      // Remove selected trainees from eligible list
      setEligibleTrainees((prev) =>
        prev.filter(
          (trainee) =>
            !selectedTrainees.some(
              (selected) => selected.trainee_id === trainee.trainee_id
            )
        )
      );
      setError(null);
    } catch (err) {
      console.error("Error enrolling trainees:", err);
      setError("Failed to enroll trainees. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container my-4">
      {error && <div className="alert alert-danger">{error}</div>}

      {isLoading ? (
        <div className="text-center my-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : eligibleTrainees.length > 0 ? (
        <form onSubmit={handleEnroll}>
          <p>
            Selected Trainees: <strong>{selectedTrainees.length}</strong>
          </p>
          <table className="table table-bordered table-striped">
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    onChange={handleCheckAll}
                    checked={
                      eligibleTrainees.length > 0 &&
                      selectedTrainees.length === eligibleTrainees.length
                    }
                  />
                </th>
                <th>Full Name</th>
                <th>Organization</th>
                <th>Phone</th>
                <th>Request Date</th>
              </tr>
            </thead>
            <tbody>
              {eligibleTrainees.map((trainee) => (
                <tr key={trainee.trainee_id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedTrainees.some(
                        (t) => t.trainee_id === trainee.trainee_id
                      )}
                      onChange={() => handleCheckboxChange(trainee)}
                    />
                  </td>
                  <td>{trainee.full_name}</td>
                  <td>{trainee.organization || "N/A"}</td>
                  <td>{trainee.phone}</td>
                  <td>
                    {trainee.request_date
                      ? new Date(trainee.request_date).toLocaleDateString()
                      : "N/A"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="text-end">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                  ></span>
                  Assigning...
                </>
              ) : (
                "Assign"
              )}
            </button>
          </div>
        </form>
      ) : (
        <div className="alert alert-info">No eligible trainees found.</div>
      )}
    </div>
  );
};

export default EnrollmentForm;
