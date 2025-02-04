// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const EnrolledList = ({ scheduleId, refreshData }) => {
//   const [enrolledTrainees, setEnrolledTrainees] = useState([]);
//   const [selectedTrainees, setSelectedTrainees] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [showConfirm, setShowConfirm] = useState(false); // State for confirmation modal
//   const [successMessage, setSuccessMessage] = useState(null); // Success message state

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
//           setError(
//             error.response?.data?.message ||
//               "Failed to fetch enrolled trainees. Please try again."
//           );
//         })
//         .finally(() => setLoading(false));
//     }
//   }, [scheduleId]);

//   // Handle checkbox changes for selecting/unselecting trainees
//   const handleCheckboxChange = (traineeId) => {
//     setSelectedTrainees((prevSelected) =>
//       prevSelected.includes(traineeId)
//         ? prevSelected.filter((id) => id !== traineeId)
//         : [...prevSelected, traineeId]
//     );
//   };

//   // Handle select all functionality
//   const handleSelectAll = () => {
//     if (selectedTrainees.length === enrolledTrainees.length) {
//       setSelectedTrainees([]); // Deselect all if already all selected
//     } else {
//       setSelectedTrainees(
//         enrolledTrainees.map((trainee) => trainee.trainee_id)
//       ); // Select all trainees
//     }
//   };

//   // Confirm and proceed with unenrollment
//   const confirmUnEnroll = async () => {
//     setShowConfirm(false);
//     setLoading(true);
//     setError(null);

//     if (selectedTrainees.length === 0) {
//       setError("Please select at least one trainee to unenroll.");
//       setLoading(false);
//       return;
//     }

//     try {
//       await axios.post(`/api/enrollments/unenroll`, {
//         scheduleId,
//         traineeIds: selectedTrainees,
//       });

//       // Display success message
//       setSuccessMessage("Trainees unenrolled successfully!");
//       setTimeout(() => setSuccessMessage(null), 5000);

//       // Clear selection and refresh data
//       setSelectedTrainees([]);
//       if (refreshData) {
//         refreshData(); // Call refreshData if passed in props
//       } else {
//         const response = await axios.get(
//           `/api/enrollments/enrolled/${scheduleId}`
//         );
//         setEnrolledTrainees(response.data);
//       }
//     } catch (err) {
//       console.error("Error unenrolling trainees:", err);
//       setError(
//         err.response?.data?.message ||
//           "Failed to unenroll trainees. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="container my-4">
//       {/* Success Message */}
//       {successMessage && (
//         <div className="alert alert-success">{successMessage}</div>
//       )}

//       {/* Error Message */}
//       {error && <div className="alert alert-danger">{error}</div>}

//       {/* Loading Spinner */}
//       {loading && (
//         <div className="text-center my-4">
//           <div className="spinner-border text-primary" role="status">
//             <span className="visually-hidden">Loading...</span>
//           </div>
//           <p className="mt-2">Please wait...</p>
//         </div>
//       )}

//       {/* Enrolled Trainees List */}
//       {enrolledTrainees.length > 0 && !loading && (
//         <div className="mb-4">
//           <table className="table table-bordered">
//             <thead>
//               <tr>
//                 <th>
//                   <input
//                     type="checkbox"
//                     className="form-check-input"
//                     checked={
//                       selectedTrainees.length === enrolledTrainees.length
//                     }
//                     onChange={handleSelectAll}
//                   />
//                 </th>
//                 <th>Trainee Full Name</th>
//                 <th>Organization</th>
//                 <th>Request Date</th>
//                 <th>Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {enrolledTrainees.map((trainee) => (
//                 <tr key={trainee.trainee_id}>
//                   <td>
//                     <input
//                       type="checkbox"
//                       className="form-check-input"
//                       checked={selectedTrainees.includes(trainee.trainee_id)}
//                       onChange={() => handleCheckboxChange(trainee.trainee_id)}
//                     />
//                   </td>
//                   <td>{trainee.full_name}</td>
//                   <td>{trainee.organization}</td>
//                   <td>{new Date(trainee.request_date).toLocaleDateString()}</td>
//                   <td>{trainee.status}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {/* No Trainees Found */}
//       {enrolledTrainees.length === 0 && !loading && (
//         <div className="alert alert-info">
//           No trainees found for this schedule.
//         </div>
//       )}

//       {/* Confirmation Modal */}
//       {showConfirm && (
//         <div className="modal show" style={{ display: "block" }}>
//           <div className="modal-dialog">
//             <div className="modal-content">
//               <div className="modal-header">
//                 <h5 className="modal-title">Confirm Unenrollment</h5>
//                 <button
//                   type="button"
//                   className="btn-close"
//                   onClick={() => setShowConfirm(false)}
//                 ></button>
//               </div>
//               <div className="modal-body">
//                 Are you sure you want to unenroll the selected trainees?
//               </div>
//               <div className="modal-footer">
//                 <button
//                   className="btn btn-secondary"
//                   onClick={() => setShowConfirm(false)}
//                 >
//                   Cancel
//                 </button>
//                 <button className="btn btn-danger" onClick={confirmUnEnroll}>
//                   Confirm
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Unassign Button */}
//       <div className="text-end">
//         <button
//           onClick={() => setShowConfirm(true)}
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
//             "UnEnroll Trainees"
//           )}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default EnrolledList;
// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const EnrolledList = ({ scheduleId, refreshData, onUnenrollSuccess }) => {
//   const [enrolledTrainees, setEnrolledTrainees] = useState([]);
//   const [selectedTrainees, setSelectedTrainees] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [showConfirm, setShowConfirm] = useState(false); // State for confirmation modal
//   const [successMessage, setSuccessMessage] = useState(null); // Success message state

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
//           setError(
//             error.response?.data?.message ||
//               "Failed to fetch enrolled trainees. Please try again."
//           );
//         })
//         .finally(() => setLoading(false));
//     }
//   }, [scheduleId]);

//   // Handle checkbox changes for selecting/unselecting trainees
//   const handleCheckboxChange = (traineeId) => {
//     setSelectedTrainees((prevSelected) =>
//       prevSelected.includes(traineeId)
//         ? prevSelected.filter((id) => id !== traineeId)
//         : [...prevSelected, traineeId]
//     );
//   };

//   // Handle select all functionality
//   const handleSelectAll = () => {
//     if (selectedTrainees.length === enrolledTrainees.length) {
//       setSelectedTrainees([]); // Deselect all if already all selected
//     } else {
//       setSelectedTrainees(
//         enrolledTrainees.map((trainee) => trainee.trainee_id)
//       ); // Select all trainees
//     }
//   };

//   // Confirm and proceed with unenrollment
//   const confirmUnEnroll = async () => {
//     setShowConfirm(false);
//     setLoading(true);
//     setError(null);

//     if (selectedTrainees.length === 0) {
//       setError("Please select at least one trainee to unenroll.");
//       setLoading(false);
//       return;
//     }

//     try {
//       // Call unenroll API
//       await axios.post(`/api/enrollments/unenroll`, {
//         scheduleId,
//         traineeIds: selectedTrainees,
//       });

//       // Display success message
//       setSuccessMessage("Trainees unenrolled successfully!");
//       setTimeout(() => setSuccessMessage(null), 5000);

//       // Clear selection and refresh data
//       setSelectedTrainees([]);
//       if (onUnenrollSuccess) {
//         onUnenrollSuccess(); // Trigger the success callback
//       } else {
//         const response = await axios.get(
//           `/api/enrollments/enrolled/${scheduleId}`
//         );
//         setEnrolledTrainees(response.data);
//       }
//     } catch (err) {
//       console.error("Error unenrolling trainees:", err);
//       setError(
//         err.response?.data?.message ||
//           "Failed to unenroll trainees. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="container my-4">
//       {/* Success Message */}
//       {successMessage && (
//         <div className="alert alert-success">{successMessage}</div>
//       )}

//       {/* Error Message */}
//       {error && <div className="alert alert-danger">{error}</div>}

//       {/* Loading Spinner */}
//       {loading && (
//         <div className="text-center my-4">
//           <div className="spinner-border text-primary" role="status">
//             <span className="visually-hidden">Loading...</span>
//           </div>
//           <p className="mt-2">Please wait...</p>
//         </div>
//       )}

//       {/* Enrolled Trainees List */}
//       {enrolledTrainees.length > 0 && !loading && (
//         <div className="mb-4">
//           <table className="table table-bordered">
//             <thead>
//               <tr>
//                 <th>
//                   <input
//                     type="checkbox"
//                     className="form-check-input"
//                     checked={
//                       selectedTrainees.length === enrolledTrainees.length
//                     }
//                     onChange={handleSelectAll}
//                   />
//                 </th>
//                 <th>Trainee Full Name</th>
//                 <th>Organization</th>
//                 <th>Request Date</th>
//                 <th>Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {enrolledTrainees.map((trainee) => (
//                 <tr key={trainee.trainee_id}>
//                   <td>
//                     <input
//                       type="checkbox"
//                       className="form-check-input"
//                       checked={selectedTrainees.includes(trainee.trainee_id)}
//                       onChange={() => handleCheckboxChange(trainee.trainee_id)}
//                     />
//                   </td>
//                   <td>{trainee.full_name}</td>
//                   <td>{trainee.organization}</td>
//                   <td>{new Date(trainee.request_date).toLocaleDateString()}</td>
//                   <td>{trainee.status}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {/* No Trainees Found */}
//       {enrolledTrainees.length === 0 && !loading && (
//         <div className="alert alert-info">
//           No trainees found for this schedule.
//         </div>
//       )}

//       {/* Confirmation Modal */}
//       {showConfirm && (
//         <div className="modal show" style={{ display: "block" }}>
//           <div className="modal-dialog">
//             <div className="modal-content">
//               <div className="modal-header">
//                 <h5 className="modal-title">Confirm Unenrollment</h5>
//                 <button
//                   type="button"
//                   className="btn-close"
//                   onClick={() => setShowConfirm(false)}
//                 ></button>
//               </div>
//               <div className="modal-body">
//                 Are you sure you want to unenroll the selected trainees?
//               </div>
//               <div className="modal-footer">
//                 <button
//                   className="btn btn-secondary"
//                   onClick={() => setShowConfirm(false)}
//                 >
//                   Cancel
//                 </button>
//                 <button className="btn btn-danger" onClick={confirmUnEnroll}>
//                   Confirm
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Unassign Button */}
//       <div className="text-end">
//         <button
//           onClick={() => setShowConfirm(true)}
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
//             "UnEnroll Trainees"
//           )}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default EnrolledList;

// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const EnrolledList = ({ scheduleId, refreshData, onUnenrollSuccess }) => {
//   const [enrolledTrainees, setEnrolledTrainees] = useState([]);
//   const [selectedTrainees, setSelectedTrainees] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [showConfirm, setShowConfirm] = useState(false); // State for confirmation modal
//   const [successMessage, setSuccessMessage] = useState(null); // Success message state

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
//           setError(
//             error.response?.data?.message ||
//               "Failed to fetch enrolled trainees. Please try again."
//           );
//         })
//         .finally(() => setLoading(false));
//     }
//   }, [scheduleId]);

//   // Handle checkbox changes for selecting/unselecting trainees
//   const handleCheckboxChange = (traineeId) => {
//     setSelectedTrainees((prevSelected) =>
//       prevSelected.includes(traineeId)
//         ? prevSelected.filter((id) => id !== traineeId)
//         : [...prevSelected, traineeId]
//     );
//   };

//   // Handle select all functionality
//   const handleSelectAll = () => {
//     if (selectedTrainees.length === enrolledTrainees.length) {
//       setSelectedTrainees([]); // Deselect all if already all selected
//     } else {
//       setSelectedTrainees(
//         enrolledTrainees.map((trainee) => trainee.trainee_id)
//       ); // Select all trainees
//     }
//   };

//   // Confirm and proceed with unenrollment
//   const confirmUnEnroll = async () => {
//     setShowConfirm(false);
//     setLoading(true);
//     setError(null);

//     if (selectedTrainees.length === 0) {
//       setError("Please select at least one trainee to unenroll.");
//       setLoading(false);
//       return;
//     }

//     try {
//       // Call unenroll API
//       await axios.post(`/api/enrollments/unenroll`, {
//         scheduleId,
//         traineeIds: selectedTrainees,
//       });

//       // Display success message
//       setSuccessMessage("Trainees unenrolled successfully!");
//       setTimeout(() => setSuccessMessage(null), 5000);

//       // Clear selection and refresh data
//       setSelectedTrainees([]);
//       if (onUnenrollSuccess) {
//         onUnenrollSuccess(); // Trigger the success callback
//       } else {
//         const response = await axios.get(
//           `/api/enrollments/enrolled/${scheduleId}`
//         );
//         setEnrolledTrainees(response.data);
//       }
//     } catch (err) {
//       console.error("Error unenrolling trainees:", err);
//       setError(
//         err.response?.data?.message ||
//           "Failed to unenroll trainees. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const updateTraineeStatus = async (status) => {
//     if (selectedTrainees.length === 0) return;

//     try {
//       setLoading(true);
//       await axios.post("/api/enrollments/update-status", {
//         scheduleId,
//         traineeIds: selectedTrainees,
//         status,
//       });
//       setSuccessMessage(`Status updated to ${status}`);
//       refreshData();
//     } catch (error) {
//       setError("Failed to update trainee status.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const approveTraineeStatus = async () => {
//     if (selectedTrainees.length === 0) return;

//     try {
//       setLoading(true);
//       await axios.post("/api/enrollments/approve-status", {
//         scheduleId,
//         traineeIds: selectedTrainees,
//       });
//       setSuccessMessage("Trainee statuses approved successfully");
//       refreshData();
//     } catch (error) {
//       setError("Failed to approve trainee statuses.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="container my-4">
//       {/* Success Message */}
//       {successMessage && (
//         <div className="alert alert-success">{successMessage}</div>
//       )}

//       {/* Error Message */}
//       {error && <div className="alert alert-danger">{error}</div>}

//       {/* Loading Spinner */}
//       {loading && (
//         <div className="text-center my-4">
//           <div className="spinner-border text-primary" role="status">
//             <span className="visually-hidden">Loading...</span>
//           </div>
//           <p className="mt-2">Please wait...</p>
//         </div>
//       )}

//       {/* Enrolled Trainees List */}
//       {enrolledTrainees.length > 0 && !loading && (
//         <div className="mb-4">
//           <table className="table table-bordered">
//             <thead>
//               <tr>
//                 <th>
//                   <input
//                     type="checkbox"
//                     className="form-check-input"
//                     checked={
//                       selectedTrainees.length === enrolledTrainees.length
//                     }
//                     onChange={handleSelectAll}
//                   />
//                 </th>
//                 <th>Trainee Full Name</th>
//                 <th>Organization</th>
//                 <th>Request Date</th>
//                 <th>Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {enrolledTrainees.map((trainee) => (
//                 <tr key={trainee.trainee_id}>
//                   <td>
//                     <input
//                       type="checkbox"
//                       className="form-check-input"
//                       checked={selectedTrainees.includes(trainee.trainee_id)}
//                       onChange={() => handleCheckboxChange(trainee.trainee_id)}
//                     />
//                   </td>
//                   <td>{trainee.full_name}</td>
//                   <td>{trainee.organization}</td>
//                   <td>{new Date(trainee.request_date).toLocaleDateString()}</td>
//                   <td>{trainee.status}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {/* No Trainees Found */}
//       {enrolledTrainees.length === 0 && !loading && (
//         <div className="alert alert-info">
//           No trainees found for this schedule.
//         </div>
//       )}

//       {/* Confirmation Modal */}
//       {showConfirm && (
//         <div className="modal show" style={{ display: "block" }}>
//           <div className="modal-dialog">
//             <div className="modal-content">
//               <div className="modal-header">
//                 <h5 className="modal-title">Confirm Unenrollment</h5>
//                 <button
//                   type="button"
//                   className="btn-close"
//                   onClick={() => setShowConfirm(false)}
//                 ></button>
//               </div>
//               <div className="modal-body">
//                 Are you sure you want to unenroll the selected trainees?
//               </div>
//               <div className="modal-footer">
//                 <button
//                   className="btn btn-secondary"
//                   onClick={() => setShowConfirm(false)}
//                 >
//                   Cancel
//                 </button>
//                 <button className="btn btn-danger" onClick={confirmUnEnroll}>
//                   Confirm
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Unassign Button */}
//       <div className="text-end">
//         <div className="d-flex justify-content-end gap-3">
//           <button
//             className="btn btn-success"
//             disabled={selectedTrainees.length === 0 || loading}
//             onClick={() => updateTraineeStatus("Completed")}
//           >
//             Mark as Completed
//           </button>
//           <button
//             className="btn btn-warning"
//             disabled={selectedTrainees.length === 0 || loading}
//             onClick={() => updateTraineeStatus("Incomplete")}
//           >
//             Mark as Incomplete
//           </button>
//           <button
//             className="btn btn-primary"
//             disabled={selectedTrainees.length === 0 || loading}
//             onClick={approveTraineeStatus}
//           >
//             Approve
//           </button>
//         </div>

//         <button
//           onClick={() => setShowConfirm(true)}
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
//             "UnEnroll Trainees"
//           )}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default EnrolledList;

// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const EnrolledList = ({ scheduleId, refreshData, onUnenrollSuccess }) => {
//   const [enrolledTrainees, setEnrolledTrainees] = useState([]);
//   const [selectedTrainees, setSelectedTrainees] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [showConfirm, setShowConfirm] = useState(false); // State for confirmation modal
//   const [successMessage, setSuccessMessage] = useState(null); // Success message state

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
//           setError(
//             error.response?.data?.message ||
//               "Failed to fetch enrolled trainees. Please try again."
//           );
//         })
//         .finally(() => setLoading(false));
//     }
//   }, [scheduleId]);

//   // Handle checkbox changes for selecting/unselecting trainees
//   const handleCheckboxChange = (traineeId) => {
//     setSelectedTrainees((prevSelected) =>
//       prevSelected.includes(traineeId)
//         ? prevSelected.filter((id) => id !== traineeId)
//         : [...prevSelected, traineeId]
//     );
//   };

//   // Handle select all functionality
//   const handleSelectAll = () => {
//     if (selectedTrainees.length === enrolledTrainees.length) {
//       setSelectedTrainees([]); // Deselect all if already all selected
//     } else {
//       setSelectedTrainees(
//         enrolledTrainees.map((trainee) => trainee.trainee_id)
//       ); // Select all trainees
//     }
//   };

//   // Confirm and proceed with unenrollment
//   const confirmUnEnroll = async () => {
//     setShowConfirm(false);
//     setLoading(true);
//     setError(null);

//     if (selectedTrainees.length === 0) {
//       setError("Please select at least one trainee to unenroll.");
//       setLoading(false);
//       return;
//     }

//     try {
//       // Call unenroll API
//       await axios.post(`/api/enrollments/unenroll`, {
//         scheduleId,
//         traineeIds: selectedTrainees,
//       });

//       // Display success message
//       setSuccessMessage("Trainees unenrolled successfully!");
//       setTimeout(() => setSuccessMessage(null), 5000);

//       // Clear selection and refresh data
//       setSelectedTrainees([]);
//       if (onUnenrollSuccess) {
//         onUnenrollSuccess(); // Trigger the success callback
//       } else {
//         const response = await axios.get(
//           `/api/enrollments/enrolled/${scheduleId}`
//         );
//         setEnrolledTrainees(response.data);
//       }
//     } catch (err) {
//       console.error("Error unenrolling trainees:", err);
//       setError(
//         err.response?.data?.message ||
//           "Failed to unenroll trainees. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   // const updateTraineeStatus = async (status) => {
//   //   if (selectedTrainees.length === 0) return;

//   //   try {
//   //     setLoading(true);
//   //     await axios.post("/api/enrollments/update-status", {
//   //       scheduleId,
//   //       traineeIds: selectedTrainees,
//   //       status,
//   //     });
//   //     setSuccessMessage(`Status updated to ${status}`);
//   //     refreshData();
//   //   } catch (error) {
//   //     setError("Failed to update trainee status.");
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

//   const updateTraineeStatus = async (status) => {
//     if (!["Completed", "Incomplete", "Canceled"].includes(status)) {
//       // Validate status
//       setError("Invalid status provided.");
//       return;
//     }

//     if (selectedTrainees.length === 0) {
//       setError("No trainees selected.");
//       return;
//     }

//     try {
//       setLoading(true);
//       await axios.post("/api/enrollments/update-status", {
//         scheduleId,
//         traineeIds: selectedTrainees,
//         status,
//       });
//       setSuccessMessage(`Status updated to ${status}`);
//       refreshData();
//     } catch (error) {
//       setError("Failed to update trainee status.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const approveTraineeStatus = async () => {
//     if (selectedTrainees.length === 0) return;

//     try {
//       setLoading(true);
//       await axios.post("/api/enrollments/approve-status", {
//         scheduleId,
//         traineeIds: selectedTrainees,
//       });
//       setSuccessMessage("Trainee statuses approved successfully");
//       refreshData();
//     } catch (error) {
//       setError("Failed to approve trainee statuses.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="container my-4">
//       {/* Success Message */}
//       {successMessage && (
//         <div className="alert alert-success">{successMessage}</div>
//       )}

//       {/* Error Message */}
//       {error && <div className="alert alert-danger">{error}</div>}

//       {/* Loading Spinner */}
//       {loading && (
//         <div className="text-center my-4">
//           <div className="spinner-border text-primary" role="status">
//             <span className="visually-hidden">Loading...</span>
//           </div>
//           <p className="mt-2">Please wait...</p>
//         </div>
//       )}

//       {/* Enrolled Trainees List */}
//       {enrolledTrainees.length > 0 && !loading && (
//         <div className="mb-4">
//           <table className="table table-bordered">
//             <thead>
//               <tr>
//                 <th>
//                   <input
//                     type="checkbox"
//                     className="form-check-input"
//                     checked={
//                       selectedTrainees.length === enrolledTrainees.length
//                     }
//                     onChange={handleSelectAll}
//                   />
//                 </th>
//                 <th>Trainee Full Name</th>
//                 <th>Organization</th>
//                 <th>Request Date</th>
//                 <th>Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {enrolledTrainees.map((trainee) => (
//                 <tr key={trainee.trainee_id}>
//                   <td>
//                     <input
//                       type="checkbox"
//                       className="form-check-input"
//                       checked={selectedTrainees.includes(trainee.trainee_id)}
//                       onChange={() => handleCheckboxChange(trainee.trainee_id)}
//                     />
//                   </td>
//                   <td>{trainee.full_name}</td>
//                   <td>{trainee.organization}</td>
//                   <td>{new Date(trainee.request_date).toLocaleDateString()}</td>
//                   <td>{trainee.status}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {/* No Trainees Found */}
//       {enrolledTrainees.length === 0 && !loading && (
//         <div className="alert alert-info">
//           No trainees found for this schedule.
//         </div>
//       )}

//       {/* Confirmation Modal */}
//       {showConfirm && (
//         <div className="modal show" style={{ display: "block" }}>
//           <div className="modal-dialog">
//             <div className="modal-content">
//               <div className="modal-header">
//                 <h5 className="modal-title">Confirm Unenrollment</h5>
//                 <button
//                   type="button"
//                   className="btn-close"
//                   onClick={() => setShowConfirm(false)}
//                 ></button>
//               </div>
//               <div className="modal-body">
//                 Are you sure you want to unenroll the selected trainees?
//               </div>
//               <div className="modal-footer">
//                 <button
//                   className="btn btn-secondary"
//                   onClick={() => setShowConfirm(false)}
//                 >
//                   Cancel
//                 </button>
//                 <button className="btn btn-danger" onClick={confirmUnEnroll}>
//                   Confirm
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Unassign Button */}
//       <div className="text-end">
//         <div className="d-flex justify-content-end gap-3">
//           <button
//             className="btn btn-success"
//             disabled={selectedTrainees.length === 0 || loading}
//             onClick={() => updateTraineeStatus("Completed")}
//           >
//             Mark as Completed
//           </button>
//           <button
//             className="btn btn-warning"
//             disabled={selectedTrainees.length === 0 || loading}
//             onClick={() => updateTraineeStatus("Incomplete")}
//           >
//             Mark as Incomplete
//           </button>
//           <button
//             onClick={() => updateTraineeStatus("Canceled")}
//             disabled={selectedTrainees.length === 0 || loading}
//             style={{ backgroundColor: "red", color: "white" }}
//           >
//             Cancel
//           </button>
//           <button
//             className="btn btn-primary"
//             disabled={selectedTrainees.length === 0 || loading}
//             onClick={approveTraineeStatus}
//           >
//             Approve
//           </button>
//         </div>

//         <button
//           onClick={() => setShowConfirm(true)}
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
//             "UnEnroll Trainees"
//           )}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default EnrolledList;

// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const EnrolledList = ({ scheduleId, refreshData, onUnenrollSuccess }) => {
//   const [enrolledTrainees, setEnrolledTrainees] = useState([]);
//   const [selectedTrainees, setSelectedTrainees] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [successMessage, setSuccessMessage] = useState(null);
//   const [isApproved, setIsApproved] = useState(false); // New state for approval

//   // Fetch trainees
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
//           setError(
//             error.response?.data?.message ||
//               "Failed to fetch enrolled trainees. Please try again."
//           );
//         })
//         .finally(() => setLoading(false));
//     }
//   }, [scheduleId]);

//   // Handle checkbox changes
//   const handleCheckboxChange = (traineeId) => {
//     setSelectedTrainees((prevSelected) =>
//       prevSelected.includes(traineeId)
//         ? prevSelected.filter((id) => id !== traineeId)
//         : [...prevSelected, traineeId]
//     );
//   };

//   // Select all
//   const handleSelectAll = () => {
//     if (selectedTrainees.length === enrolledTrainees.length) {
//       setSelectedTrainees([]);
//     } else {
//       setSelectedTrainees(
//         enrolledTrainees.map((trainee) => trainee.trainee_id)
//       );
//     }
//   };

//   // Unenroll trainees
//   const confirmUnEnroll = async () => {
//     setShowConfirm(false);
//     setLoading(true);
//     setError(null);

//     if (selectedTrainees.length === 0) {
//       setError("Please select at least one trainee to unenroll.");
//       setLoading(false);
//       return;
//     }

//     try {
//       await axios.post(`/api/enrollments/unenroll`, {
//         scheduleId,
//         traineeIds: selectedTrainees,
//       });

//       setSuccessMessage("Trainees unenrolled successfully!");
//       setTimeout(() => setSuccessMessage(null), 5000);

//       setSelectedTrainees([]);
//       if (onUnenrollSuccess) {
//         onUnenrollSuccess();
//       } else {
//         const response = await axios.get(
//           `/api/enrollments/enrolled/${scheduleId}`
//         );
//         setEnrolledTrainees(response.data);
//       }
//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//           "Failed to unenroll trainees. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Update trainee status
//   const updateTraineeStatus = async (status) => {
//     if (!["Completed", "Incomplete", "Canceled"].includes(status)) {
//       setError("Invalid status provided.");
//       return;
//     }

//     if (selectedTrainees.length === 0) {
//       setError("No trainees selected.");
//       return;
//     }

//     try {
//       setLoading(true);
//       await axios.post("/api/enrollments/update-status", {
//         scheduleId,
//         traineeIds: selectedTrainees,
//         status,
//       });
//       setSuccessMessage(`Status updated to ${status}`);
//       refreshData();
//     } catch (error) {
//       setError("Failed to update trainee status.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Approve trainee statuses
//   const approveTraineeStatus = async () => {
//     if (selectedTrainees.length === 0) return;

//     try {
//       setLoading(true);
//       setError(null);
//       await axios.post("/api/enrollments/approve-status", {
//         scheduleId,
//         traineeIds: selectedTrainees,
//       });
//       setIsApproved(true); // Mark as approved
//       setSuccessMessage("Trainee statuses approved successfully");
//       setTimeout(() => setSuccessMessage(null), 5000);
//       refreshData();
//     } catch (error) {
//       setError("Failed to approve trainee statuses.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="container my-4">
//       {successMessage && (
//         <div className="alert alert-success">{successMessage}</div>
//       )}
//       {error && <div className="alert alert-danger">{error}</div>}
//       {loading && (
//         <div className="text-center my-4">
//           <div className="spinner-border text-primary" role="status">
//             <span className="visually-hidden">Loading...</span>
//           </div>
//           <p className="mt-2">Please wait...</p>
//         </div>
//       )}
//       {enrolledTrainees.length > 0 && !loading && (
//         <div className="mb-4">
//           <table className="table table-bordered">
//             <thead>
//               <tr>
//                 <th>
//                   <input
//                     type="checkbox"
//                     className="form-check-input"
//                     disabled={isApproved}
//                     checked={
//                       selectedTrainees.length === enrolledTrainees.length
//                     }
//                     onChange={handleSelectAll}
//                   />
//                 </th>
//                 <th>Trainee Full Name</th>
//                 <th>Organization</th>
//                 <th>Request Date</th>
//                 <th>Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {enrolledTrainees.map((trainee) => (
//                 <tr key={trainee.trainee_id}>
//                   <td>
//                     <input
//                       type="checkbox"
//                       className="form-check-input"
//                       disabled={isApproved}
//                       checked={selectedTrainees.includes(trainee.trainee_id)}
//                       onChange={() => handleCheckboxChange(trainee.trainee_id)}
//                     />
//                   </td>
//                   <td>{trainee.full_name}</td>
//                   <td>{trainee.organization}</td>
//                   <td>{new Date(trainee.request_date).toLocaleDateString()}</td>
//                   <td>{trainee.status}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//       {enrolledTrainees.length === 0 && !loading && (
//         <div className="alert alert-info">
//           No trainees found for this schedule.
//         </div>
//       )}
//       <div className="text-end">
//         <div className="d-flex justify-content-end gap-3">
//           <button
//             className="btn btn-success"
//             disabled={selectedTrainees.length === 0 || loading || isApproved}
//             onClick={() => updateTraineeStatus("Completed")}
//           >
//             Mark as Completed
//           </button>
//           <button
//             className="btn btn-warning"
//             disabled={selectedTrainees.length === 0 || loading || isApproved}
//             onClick={() => updateTraineeStatus("Incomplete")}
//           >
//             Mark as Incomplete
//           </button>
//           <button
//             onClick={() => updateTraineeStatus("Canceled")}
//             disabled={selectedTrainees.length === 0 || loading || isApproved}
//             style={{ backgroundColor: "red", color: "white" }}
//           >
//             Cancel
//           </button>
//           <button
//             className="btn btn-primary"
//             disabled={selectedTrainees.length === 0 || loading || isApproved}
//             onClick={approveTraineeStatus}
//           >
//             {isApproved ? "Approved" : "Approve"}
//           </button>
//         </div>
//         <button
//           onClick={() => setShowConfirm(true)}
//           className="btn btn-danger"
//           disabled={selectedTrainees.length === 0 || loading || isApproved}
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
//             "UnEnroll Trainees"
//           )}
//         </button>
//       </div>
//       {showConfirm && (
//         <div className="modal show" style={{ display: "block" }}>
//           <div className="modal-dialog">
//             <div className="modal-content">
//               <div className="modal-header">
//                 <h5 className="modal-title">Confirm Unenrollment</h5>
//                 <button
//                   type="button"
//                   className="btn-close"
//                   onClick={() => setShowConfirm(false)}
//                 ></button>
//               </div>
//               <div className="modal-body">
//                 Are you sure you want to unenroll the selected trainees?
//               </div>
//               <div className="modal-footer">
//                 <button
//                   className="btn btn-secondary"
//                   onClick={() => setShowConfirm(false)}
//                 >
//                   {" "}
//                   Cancel{" "}
//                 </button>
//                 <button className="btn btn-danger" onClick={confirmUnEnroll}>
//                   {" "}
//                   Confirm{" "}
//                 </button>
//               </div>{" "}
//             </div>{" "}
//           </div>{" "}
//         </div>
//       )}{" "}
//     </div>
//   );
// };

// export default EnrolledList;

import React, { useState, useEffect } from "react";
import axios from "axios";

const EnrolledList = ({ scheduleId, refreshData, onUnenrollSuccess }) => {
  const [enrolledTrainees, setEnrolledTrainees] = useState([]);
  const [selectedTrainees, setSelectedTrainees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [successMessage, setSuccessMessage] = useState(null);
  const [isApproved, setIsApproved] = useState(false); // New state for approval
  const [list, setList] = useState([]);

  // Fetch trainees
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
          setError(
            error.response?.data?.message ||
              "Failed to fetch enrolled trainees. Please try again."
          );
        })
        .finally(() => setLoading(false));
    }
  }, [scheduleId]);

  // Handle checkbox changes
  const handleCheckboxChange = (traineeId) => {
    setSelectedTrainees((prevSelected) =>
      prevSelected.includes(traineeId)
        ? prevSelected.filter((id) => id !== traineeId)
        : [...prevSelected, traineeId]
    );
  };

  // Select all
  const handleSelectAll = () => {
    if (selectedTrainees.length === enrolledTrainees.length) {
      setSelectedTrainees([]);
    } else {
      setSelectedTrainees(
        enrolledTrainees.map((trainee) => trainee.trainee_id)
      );
    }
  };

  // Unenroll trainees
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

      setSuccessMessage("Trainees unenrolled successfully!");
      setTimeout(() => setSuccessMessage(null), 5000);

      setSelectedTrainees([]);
      if (onUnenrollSuccess) {
        onUnenrollSuccess();
      } else {
        const response = await axios.get(
          `/api/enrollments/enrolled/${scheduleId}`
        );
        setEnrolledTrainees(response.data);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to unenroll trainees. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Update trainee status

  const updateTraineeStatus = async (status) => {
    if (!["Completed", "Incomplete", "Canceled"].includes(status)) {
      setError("Invalid status provided.");
      return;
    }

    if (selectedTrainees.length === 0) {
      setError("No trainees selected.");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Send status update request to the server
      await axios.post("/api/enrollments/update-status", {
        scheduleId,
        traineeIds: selectedTrainees,
        status,
      });

      // Optimistically update the UI
      setEnrolledTrainees((prevTrainees) =>
        prevTrainees.map((trainee) =>
          selectedTrainees.includes(trainee.trainee_id)
            ? { ...trainee, status }
            : trainee
        )
      );

      setSuccessMessage(`Status updated to ${status}`);
      setTimeout(() => setSuccessMessage(null), 5000);

      // Clear selected trainees
      setSelectedTrainees([]);
    } catch (error) {
      setError("Failed to update trainee status. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Approve trainee statuses
  // const approveTraineeStatus = async () => {
  //   if (selectedTrainees.length === 0) {
  //     setError("No trainees selected.");
  //     return;
  //   }

  //   try {
  //     setLoading(true);
  //     setError(null);

  //     // Send approval request to the server
  //     const response = await axios.post("/api/enrollments/approve-status", {
  //       scheduleId,
  //       traineeIds: selectedTrainees,
  //     });

  //     if (response?.data?.message) {
  //       setSuccessMessage(response.data.message);
  //     }

  //     setIsApproved(true); // Mark the status as approved
  //     setTimeout(() => setSuccessMessage(null), 5000);

  //     // Refresh data after successful approval
  //     refreshData();
  //   } catch (error) {
  //     // Handle specific errors, including trainees with "Enrolled" status
  //     const errorMessage =
  //       error.response?.data?.message ||
  //       "Failed to approve trainee statuses. Please try again.";
  //     setError(errorMessage);
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  // const approveEnrollment = async () => {
  //   if (!scheduleId) {
  //     setError("Schedule ID is required to approve the enrollment.");
  //     return;
  //   }

  //   try {
  //     setLoading(true);
  //     setError(null);
  //     setSuccessMessage(null); // Clear previous success message

  //     // Send approval request to the server
  //     const response = await axios.post("/api/enrollments/approve-status", {
  //       scheduleId,
  //     });

  //     if (response?.data?.message) {
  //       setSuccessMessage(response.data.message); // Set success message
  //     } else {
  //       setSuccessMessage("Enrollment approved successfully!"); // Fallback success message
  //     }

  //     // Mark the enrollment as approved
  //     setIsApproved(true);
  //     setTimeout(() => setSuccessMessage(null), 5000);

  //     // Refresh the data to reflect changes
  //     refreshData();
  //   } catch (error) {
  //     // Handle server errors
  //     console.error("Approval error:", error); // Log error for debugging
  //     const errorMessage =
  //       error.response?.data?.message ||
  //       "Failed to approve the enrollment. Please try again.";
  //     setError(errorMessage); // Set error message
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // const approveEnrollment = async () => {
  //   if (!scheduleId) {
  //     setError("Schedule ID is required to approve the enrollment.");
  //     return;
  //   }

  //   try {
  //     setLoading(true);
  //     setError(null);
  //     setSuccessMessage(null); // Clear previous success message

  //     // Send approval request to the server
  //     const response = await axios.post("/api/enrollments/approve-status", {
  //       scheduleId,
  //     });

  //     if (response?.data?.message) {
  //       setSuccessMessage(response.data.message); // Set success message
  //     } else {
  //       setSuccessMessage("Enrollment approved successfully!"); // Fallback success message
  //     }

  //     // Mark the enrollment as approved
  //     setIsApproved(true);
  //     setTimeout(() => setSuccessMessage(null), 5000);

  //     // Refresh the data to reflect changes
  //     if (refreshData) refreshData(); // Ensure this function is called only if it exists
  //   } catch (error) {
  //     console.error("Approval error:", error); // Log error for debugging
  //     const errorMessage =
  //       error.response?.data?.message ||
  //       "Failed to approve the enrollment. Please try again.";
  //     setError(errorMessage); // Set error message
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const approveEnrollment = async () => {
    if (!scheduleId) {
      setError("Schedule ID is required to approve the enrollment.");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setSuccessMessage(null); // Clear previous success message

      // Send approval request to the server
      const response = await axios.post("/api/enrollments/approve-status", {
        scheduleId,
      });

      if (response?.data?.message) {
        setSuccessMessage(response.data.message); // Set success message
      } else {
        setSuccessMessage("Enrollment approved successfully!"); // Fallback success message
      }

      // Show confirmation alert
      window.alert("Enrollment approved successfully!");

      // Mark the enrollment as approved
      setIsApproved(true);

      // Clear the list by setting it to an empty array
      if (refreshData) {
        refreshData(); // Call refresh function if available
      } else {
        setList([]); // Assuming `list` is the state holding the list of enrollments
      }

      setTimeout(() => setSuccessMessage(null), 5000);
    } catch (error) {
      console.error("Approval error:", error); // Log error for debugging
      const errorMessage =
        error.response?.data?.message ||
        "Failed to approve the enrollment. Please try again.";
      setError(errorMessage); // Set error message
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-4">
      {successMessage && (
        <div className="alert alert-success">{successMessage}</div>
      )}
      {error && <div className="alert alert-danger">{error}</div>}
      {loading && (
        <div className="text-center my-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Please wait...</p>
        </div>
      )}
      {enrolledTrainees.length > 0 && !loading && (
        <div className="mb-4">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    className="form-check-input"
                    disabled={isApproved}
                    checked={
                      selectedTrainees.length === enrolledTrainees.length
                    }
                    onChange={handleSelectAll}
                  />
                </th>
                <th>Trainee Full Name</th>
                <th>Organization</th>
                <th>Request Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {enrolledTrainees.map((trainee) => (
                <tr key={trainee.trainee_id}>
                  <td>
                    <input
                      type="checkbox"
                      className="form-check-input"
                      disabled={isApproved}
                      checked={selectedTrainees.includes(trainee.trainee_id)}
                      onChange={() => handleCheckboxChange(trainee.trainee_id)}
                    />
                  </td>
                  <td>{trainee.full_name}</td>
                  <td>{trainee.organization}</td>
                  <td>{new Date(trainee.request_date).toLocaleDateString()}</td>
                  <td>{trainee.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {enrolledTrainees.length === 0 && !loading && (
        <div className="alert alert-info">
          No trainees found for this schedule.
        </div>
      )}
      <div className="text-end">
        <div className="d-flex justify-content-end gap-3">
          <button
            className="btn btn-success"
            disabled={selectedTrainees.length === 0 || loading || isApproved}
            onClick={() => updateTraineeStatus("Completed")}
          >
            Mark as Completed
          </button>
          <button
            className="btn btn-warning"
            disabled={selectedTrainees.length === 0 || loading || isApproved}
            onClick={() => updateTraineeStatus("Incomplete")}
          >
            Mark as Incomplete
          </button>
          <button
            onClick={() => updateTraineeStatus("Canceled")}
            disabled={selectedTrainees.length === 0 || loading || isApproved}
            style={{ backgroundColor: "red", color: "white" }}
          >
            Cancel
          </button>
          <button
            className="btn btn-primary"
            disabled={selectedTrainees.length === 0 || loading || isApproved}
            onClick={approveEnrollment}
          >
            {isApproved ? "Approved" : "Approve"}
          </button>
        </div>
        <button
          onClick={() => setShowConfirm(true)}
          className="btn btn-danger"
          disabled={selectedTrainees.length === 0 || loading || isApproved}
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
            "UnEnroll Trainees"
          )}
        </button>
      </div>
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
                  {" "}
                  Cancel{" "}
                </button>
                <button className="btn btn-danger" onClick={confirmUnEnroll}>
                  {" "}
                  Confirm{" "}
                </button>
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>
      )}{" "}
    </div>
  );
};

export default EnrolledList;
