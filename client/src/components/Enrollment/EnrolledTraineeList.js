

// import React, { useState, useEffect } from "react";
// import axios from "axios";


// const EnrolledList = ({ scheduleId, refreshData }) => {
//   const [enrolledTrainees, setEnrolledTrainees] = useState([]); // List of enrolled trainees
//   const [selectedTrainees, setSelectedTrainees] = useState([]); // List of selected trainees for unenrollment
//   const [loading, setLoading] = useState(false); // Loading state
//   const [error, setError] = useState(null); // Error state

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
//   }, [scheduleId]); // Run effect when scheduleId changes

//   // Handle checkbox changes for selecting/unselecting trainees
//   const handleCheckboxChange = (traineeId) => {
//     setSelectedTrainees((prevSelected) => {
//       if (prevSelected.includes(traineeId)) {
//         return prevSelected.filter((id) => id !== traineeId);
//       } else {
//         return [...prevSelected, traineeId];
//       }
//     });
//   };

//   // Handle unenrollment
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

//       // Success feedback
//       alert("Trainees unenrolled successfully!");

//       // Clear the selection and optionally refresh data in the parent component
//       setSelectedTrainees([]);

//       // Optionally refresh the parent component or re-fetch the list of enrolled trainees
//       if (refreshData) {
//         refreshData(); // Trigger parent component to refresh data
//       } else {
//         // Re-fetch the list of enrolled trainees after unenrollment
//         const response = await axios.get(
//           `/api/enrollments/enrolled/${scheduleId}`
//         );
//         setEnrolledTrainees(response.data); // Update the list
//       }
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

// export default EnrolledList;

import React, { useState, useEffect } from "react";
import axios from "axios";

const EnrolledList = ({ scheduleId, refreshData }) => {
  const [enrolledTrainees, setEnrolledTrainees] = useState([]);
  const [selectedTrainees, setSelectedTrainees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false); // State for confirmation modal
  const [successMessage, setSuccessMessage] = useState(null); // Success message state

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
          setError(
            error.response?.data?.message ||
              "Failed to fetch enrolled trainees. Please try again."
          );
        })
        .finally(() => setLoading(false));
    }
  }, [scheduleId]);

  // Handle checkbox changes for selecting/unselecting trainees
  const handleCheckboxChange = (traineeId) => {
    setSelectedTrainees((prevSelected) =>
      prevSelected.includes(traineeId)
        ? prevSelected.filter((id) => id !== traineeId)
        : [...prevSelected, traineeId]
    );
  };

  // Confirm and proceed with unenrollment
  const confirmUnEnroll = async () => {
    setShowConfirm(false);
    setLoading(true);
    setError(null);

    if (selectedTrainees.length === 0) {
      setError("Please select at least one trainee to unenroll.");
      setLoading(false);
      return;
    }

    try {
      await axios.post(`/api/enrollments/unenroll`, {
        scheduleId,
        traineeIds: selectedTrainees,
      });

      // Display success message
      setSuccessMessage("Trainees unenrolled successfully!");
      setTimeout(() => setSuccessMessage(null), 5000);

      // Clear selection and refresh data
      setSelectedTrainees([]);
      if (refreshData) {
        refreshData();
      } else {
        const response = await axios.get(
          `/api/enrollments/enrolled/${scheduleId}`
        );
        setEnrolledTrainees(response.data);
      }
    } catch (err) {
      console.error("Error unenrolling trainees:", err);
      setError(
        err.response?.data?.message ||
          "Failed to unenroll trainees. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-4">
      {/* Success Message */}
      {successMessage && (
        <div className="alert alert-success">{successMessage}</div>
      )}

      {/* Error Message */}
      {error && <div className="alert alert-danger">{error}</div>}

      {/* Loading Spinner */}
      {loading && (
        <div className="text-center my-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Please wait...</p>
        </div>
      )}

      {/* Enrolled Trainees List */}
      {enrolledTrainees.length > 0 && !loading && (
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
                    aria-label={`Select ${trainee.full_name}`}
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

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="modal show" style={{ display: "block" }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Unenrollment</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowConfirm(false)}
                ></button>
              </div>
              <div className="modal-body">
                Are you sure you want to unenroll the selected trainees?
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowConfirm(false)}
                >
                  Cancel
                </button>
                <button className="btn btn-danger" onClick={confirmUnEnroll}>
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Unassign Button */}
      <div className="text-end">
        <button
          onClick={() => setShowConfirm(true)}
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

export default EnrolledList;
