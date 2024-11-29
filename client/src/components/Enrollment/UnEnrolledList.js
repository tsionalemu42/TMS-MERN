// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const EnrolledList = ({ scheduleId, refreshData }) => {
//   const [enrolledTrainees, setEnrolledTrainees] = useState([]);
//   const [selectedTrainees, setSelectedTrainees] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // Fetch enrolled trainees when the scheduleId changes
//   useEffect(() => {
//     if (scheduleId) {
//       setLoading(true);
//       setError(null);
//       axios
//         .get(`/api/enrollments/enrolled/${scheduleId}`)
//         .then((response) => {
//           setEnrolledTrainees(response.data);
//         })
//         .catch((error) => {
//           console.error("Error fetching enrolled trainees:", error);
//           setError("Failed to fetch enrolled trainees. Please try again.");
//         })
//         .finally(() => setLoading(false));
//     }
//   }, [scheduleId]);

//   const handleCheckboxChange = (traineeId) => {
//     setSelectedTrainees((prevSelected) => {
//       if (prevSelected.includes(traineeId)) {
//         return prevSelected.filter((id) => id !== traineeId);
//       } else {
//         return [...prevSelected, traineeId];
//       }
//     });
//   };

//   const handleUnEnroll = async () => {
//     if (selectedTrainees.length === 0) {
//       setError("Please select at least one trainee to unenroll.");
//       return;
//     }

//     try {
//       setLoading(true);
//       setError(null);

//       // Make the unenrollment API call
//       await axios.post(`/api/enrollments/unenroll`, {
//         scheduleId,
//         traineeIds: selectedTrainees,
//       });

//       // Success feedback (use toast or alert)
//       alert("Trainees unenrolled successfully!");

//       // Clear the selection and optionally refresh data in the parent component
//       setSelectedTrainees([]);
//       if (refreshData) refreshData(); // Trigger parent component to refresh data
//     } catch (err) {
//       console.error("Error unenrolling trainees:", err);
//       setError("Failed to unenroll trainees. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div>
//       {loading && <p>Loading...</p>}
//       {error && <p style={{ color: "red" }}>{error}</p>}
//       <ul>
//         {enrolledTrainees.map((trainee) => (
//           <li key={trainee.trainee_id}>
//             <label>
//               <input
//                 type="checkbox"
//                 checked={selectedTrainees.includes(trainee.trainee_id)}
//                 onChange={() => handleCheckboxChange(trainee.trainee_id)}
//               />
//               {trainee.full_name} - {trainee.phone} (<strong>Status:</strong>{" "}
//               {trainee.status}, <strong>Certificate:</strong>{" "}
//               {trainee.certificate_status})
//             </label>
//           </li>
//         ))}
//       </ul>
//       {enrolledTrainees.length === 0 && !loading && (
//         <p>No trainees found for this schedule.</p>
//       )}
//       <button
//         onClick={handleUnEnroll}
//         disabled={selectedTrainees.length === 0 || loading}
//       >
//         {loading ? "Unassigning..." : "Unassign"}
//       </button>
//     </div>
//   );
// };

// export default EnrolledList;

import React, { useState, useEffect } from "react";
import axios from "axios";

// const UnEnrolledList = ({ scheduleId, refreshData }) => {
//   const [enrolledTrainees, setEnrolledTrainees] = useState([]);
//   const [selectedTrainees, setSelectedTrainees] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // Fetch enrolled trainees when the scheduleId changes
//   useEffect(() => {
//     if (scheduleId) {
//       setLoading(true);
//       setError(null);
//       axios
//         .get(`/api/enrollments/enrolled/${scheduleId}`)
//         .then((response) => {
//           setEnrolledTrainees(response.data);
//         })
//         .catch((error) => {
//           console.error("Error fetching enrolled trainees:", error);
//           setError("Failed to fetch enrolled trainees. Please try again.");
//         })
//         .finally(() => setLoading(false));
//     }
//   }, [scheduleId]);

//   const handleCheckboxChange = (traineeId) => {
//     setSelectedTrainees((prevSelected) => {
//       if (prevSelected.includes(traineeId)) {
//         return prevSelected.filter((id) => id !== traineeId);
//       } else {
//         return [...prevSelected, traineeId];
//       }
//     });
//   };

//   const handleUnEnroll = async () => {
//     if (selectedTrainees.length === 0) {
//       setError("Please select at least one trainee to unenroll.");
//       return;
//     }

//     try {
//       setLoading(true);
//       setError(null);

//       // Make the unenrollment API call
//       await axios.post(`/api/enrollments/unenroll`, {
//         scheduleId,
//         traineeIds: selectedTrainees,
//       });

//       // Success feedback (use toast or alert)
//       alert("Trainees unenrolled successfully!");

//       // Clear the selection and optionally refresh data in the parent component
//       setSelectedTrainees([]);
//       if (refreshData) refreshData(); // Trigger parent component to refresh data
//     } catch (err) {
//       console.error("Error unenrolling trainees:", err);
//       setError("Failed to unenroll trainees. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="container my-4">
//       {/* Display Errors */}
//       {error && <div className="alert alert-danger">{error}</div>}

//       {/* Loading Spinner */}
//       {loading && (
//         <div className="text-center my-4">
//           <div className="spinner-border text-primary" role="status">
//             <span className="visually-hidden">Loading...</span>
//           </div>
//         </div>
//       )}

//       {/* Enrolled Trainees List */}
//       {enrolledTrainees.length > 0 && (
//         <div className="mb-4">
//           <div className="list-group">
//             {enrolledTrainees.map((trainee) => (
//               <label
//                 key={trainee.trainee_id}
//                 className="list-group-item d-flex justify-content-between align-items-center"
//               >
//                 <div>
//                   <input
//                     type="checkbox"
//                     className="form-check-input me-2"
//                     checked={selectedTrainees.includes(trainee.trainee_id)}
//                     onChange={() => handleCheckboxChange(trainee.trainee_id)}
//                   />
//                   {trainee.full_name}
//                   {/* - {trainee.phone}
//                   {/* <br />
//                   <small className="text-muted">
//                     <strong>Status:</strong> {trainee.status},{" "}
//                     <strong>Certificate:</strong> {trainee.certificate_status}
//                   </small> */}
//                 </div>
//               </label>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* No Trainees Found */}
//       {enrolledTrainees.length === 0 && !loading && (
//         <div className="alert alert-info">
//           No trainees found for this schedule.
//         </div>
//       )}

//       {/* Unassign Button */}
//       <div className="text-end">
//         <button
//           onClick={handleUnEnroll}
//           className="btn btn-danger"
//           disabled={selectedTrainees.length === 0 || loading}
//         >
//           {loading ? (
//             <>
//               <span
//                 className="spinner-border spinner-border-sm me-2"
//                 role="status"
//                 aria-hidden="true"
//               ></span>
//               Unassigning...
//             </>
//           ) : (
//             "Unassign"
//           )}
//         </button>
//       </div>
//     </div>
//   );
// };

const UnEnrolledList = ({ scheduleId, refreshData }) => {
  const [enrolledTrainees, setEnrolledTrainees] = useState([]); // List of enrolled trainees
  const [selectedTrainees, setSelectedTrainees] = useState([]); // List of selected trainees for unenrollment
  const [loading, setLoading] = useState(false); // Loading state
  const [error, setError] = useState(null); // Error state

  // Fetch enrolled trainees when the scheduleId changes
  useEffect(() => {
    if (scheduleId) {
      setLoading(true);
      setError(null);
      axios
        .get(`/api/enrollments/enrolled/${scheduleId}`)
        .then((response) => {
          setEnrolledTrainees(response.data);
        })
        .catch((error) => {
          console.error("Error fetching enrolled trainees:", error);
          setError("Failed to fetch enrolled trainees. Please try again.");
        })
        .finally(() => setLoading(false));
    }
  }, [scheduleId]); // Run effect when scheduleId changes

  // Handle checkbox changes for selecting/unselecting trainees
  const handleCheckboxChange = (traineeId) => {
    setSelectedTrainees((prevSelected) => {
      if (prevSelected.includes(traineeId)) {
        return prevSelected.filter((id) => id !== traineeId);
      } else {
        return [...prevSelected, traineeId];
      }
    });
  };

  // Handle unenrollment
  const handleUnEnroll = async () => {
    if (selectedTrainees.length === 0) {
      setError("Please select at least one trainee to unenroll.");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Make the unenrollment API call
      await axios.post(`/api/enrollments/unenroll`, {
        scheduleId,
        traineeIds: selectedTrainees,
      });

      // Success feedback
      alert("Trainees unenrolled successfully!");

      // Clear the selection and optionally refresh data in the parent component
      setSelectedTrainees([]);

      // Optionally refresh the parent component or re-fetch the list of enrolled trainees
      if (refreshData) {
        refreshData(); // Trigger parent component to refresh data
      } else {
        // Re-fetch the list of enrolled trainees after unenrollment
        const response = await axios.get(
          `/api/enrollments/enrolled/${scheduleId}`
        );
        setEnrolledTrainees(response.data); // Update the list
      }
    } catch (err) {
      console.error("Error unenrolling trainees:", err);
      setError("Failed to unenroll trainees. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-4">
      {/* Display Errors */}
      {error && <div className="alert alert-danger">{error}</div>}

      {/* Loading Spinner */}
      {loading && (
        <div className="text-center my-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      {/* Enrolled Trainees List */}
      {enrolledTrainees.length > 0 && (
        <div className="mb-4">
          <div className="list-group">
            {enrolledTrainees.map((trainee) => (
              <label
                key={trainee.trainee_id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <div>
                  <input
                    type="checkbox"
                    className="form-check-input me-2"
                    checked={selectedTrainees.includes(trainee.trainee_id)}
                    onChange={() => handleCheckboxChange(trainee.trainee_id)}
                  />
                  {trainee.full_name}
                </div>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* No Trainees Found */}
      {enrolledTrainees.length === 0 && !loading && (
        <div className="alert alert-info">
          No trainees found for this schedule.
        </div>
      )}

      {/* Unassign Button */}
      <div className="text-end">
        <button
          onClick={handleUnEnroll}
          className="btn btn-danger"
          disabled={selectedTrainees.length === 0 || loading}
        >
          {loading ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              ></span>
              Unassigning...
            </>
          ) : (
            "Unassign"
          )}
        </button>
      </div>
    </div>
  );
};

export default UnEnrolledList;
