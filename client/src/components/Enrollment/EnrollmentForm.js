// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const EnrollmentForm = ({ scheduleId, onEnrollSuccess }) => {
//   const [eligibleTrainees, setEligibleTrainees] = useState([]);
//   const [selectedTrainees, setSelectedTrainees] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [error, setError] = useState(null);
//   const [showConfirm, setShowConfirm] = useState(false);

//   // Function to fetch eligible trainees
//   const fetchEligibleTrainees = async () => {
//     setIsLoading(true);
//     try {
//       const response = await axios.get(
//         `/api/enrollments/${scheduleId}/eligible-trainees`
//       );
//       setEligibleTrainees(response.data || []);
//       setError(null);
//     } catch (err) {
//       console.error("Error fetching eligible trainees:", err);
//       setError("Failed to fetch eligible trainees.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Fetch eligible trainees when scheduleId changes
//   useEffect(() => {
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

//   // Confirm and proceed with enrollment
//   const confirmEnroll = async () => {
//     setShowConfirm(false);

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

//       // Notify the parent component to update enrolled/unenrolled lists
//       if (onEnrollSuccess) {
//         onEnrollSuccess(); // Refresh data in the EnrolledTraineeList
//       }

//       // Refresh the list of eligible trainees
//       fetchEligibleTrainees();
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
//         <form>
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
//               type="button"
//               className="btn btn-primary"
//               disabled={isSubmitting || selectedTrainees.length === 0}
//               onClick={() => setShowConfirm(true)}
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
//                 "Enroll Trainees"
//               )}
//             </button>
//           </div>
//         </form>
//       ) : (
//         <div className="alert alert-info">No eligible trainees found.</div>
//       )}

//       {/* Confirmation Modal */}
//       {showConfirm && (
//         <div className="modal show" style={{ display: "block" }}>
//           <div className="modal-dialog">
//             <div className="modal-content">
//               <div className="modal-header">
//                 <h5 className="modal-title">Confirm Enrollment</h5>
//                 <button
//                   type="button"
//                   className="btn-close"
//                   onClick={() => setShowConfirm(false)}
//                 ></button>
//               </div>
//               <div className="modal-body">
//                 Are you sure you want to enroll the selected trainees?
//               </div>
//               <div className="modal-footer">
//                 <button
//                   className="btn btn-secondary"
//                   onClick={() => setShowConfirm(false)}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   className="btn btn-primary"
//                   onClick={confirmEnroll}
//                   disabled={isSubmitting}
//                 >
//                   Confirm
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default EnrollmentForm;

// import React, { useState } from "react";
// import axios from "axios";
// import { Button, Alert, Spinner, Table, Modal } from "react-bootstrap";

// const EnrollmentForm = ({ scheduleId, eligibleTrainees = [], refreshData }) => {
//   const [selectedTrainees, setSelectedTrainees] = useState([]);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [error, setError] = useState(null);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [successMessage, setSuccessMessage] = useState(null);

//   // Handle trainee selection
//   const handleCheckboxChange = (trainee) => {
//     setSelectedTrainees((prevSelected) =>
//       prevSelected.some((t) => t.trainee_id === trainee.trainee_id)
//         ? prevSelected.filter((t) => t.trainee_id !== trainee.trainee_id)
//         : [...prevSelected, trainee]
//     );
//     setError(null); // Reset error on interaction
//   };

//   // Handle "Check All" checkbox
//   const handleCheckAll = (e) => {
//     setSelectedTrainees(e.target.checked ? eligibleTrainees : []);
//     setError(null); // Reset error on interaction
//   };

//   // Confirm and proceed with approval
//   const confirmApproval = async () => {
//     setShowConfirm(false);

//     if (selectedTrainees.length === 0) {
//       setError("Please select at least one trainee to approve.");
//       return;
//     }

//     const traineeIds = selectedTrainees.map((trainee) => trainee.trainee_id);

//     setIsSubmitting(true);
//     try {
//       const response = await axios.post("/api/enrollments/approve-status", {
//         scheduleId,
//         traineeIds,
//       });

//       setSuccessMessage(
//         response.data.message || "Trainee statuses approved successfully!"
//       );
//       setTimeout(() => setSuccessMessage(null), 5000); // Hide success message after 5 seconds
//       setSelectedTrainees([]); // Clear selection after successful approval

//       refreshData?.(); // Trigger refresh in the parent component if provided
//     } catch (err) {
//       console.error("Error approving trainee statuses:", err);
//       setError("Failed to approve trainee statuses. Please try again.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <div className="container my-4">
//       {/* Success Message */}
//       {successMessage && <Alert variant="success">{successMessage}</Alert>}

//       {/* Error Message */}
//       {error && <Alert variant="danger">{error}</Alert>}

//       {eligibleTrainees.length > 0 ? (
//         <form>
//           <p>
//             Selected Trainees: <strong>{selectedTrainees.length}</strong>
//           </p>
//           <Table striped bordered hover>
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
//                     aria-label="Select all trainees"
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
//                       aria-label={`Select trainee ${trainee.full_name}`}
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
//           </Table>

//           <div className="text-end">
//             <Button
//               variant="primary"
//               disabled={isSubmitting || selectedTrainees.length === 0}
//               onClick={() => setShowConfirm(true)}
//             >
//               {isSubmitting ? (
//                 <>
//                   <Spinner
//                     animation="border"
//                     variant="light"
//                     size="sm"
//                     className="me-2"
//                   />
//                   Approving...
//                 </>
//               ) : (
//                 "Approve Trainees"
//               )}
//             </Button>
//           </div>
//         </form>
//       ) : (
//         <Alert variant="info" className="text-center">
//           No eligible trainees found.
//         </Alert>
//       )}

//       {/* Confirmation Modal */}
//       <Modal
//         show={showConfirm}
//         onHide={() => setShowConfirm(false)}
//         centered
//         aria-labelledby="confirm-approve-modal"
//       >
//         <Modal.Header closeButton>
//           <Modal.Title id="confirm-approve-modal">
//             Confirm Approval
//           </Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           Are you sure you want to approve the selected trainees?
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={() => setShowConfirm(false)}>
//             Cancel
//           </Button>
//           <Button
//             variant="primary"
//             onClick={confirmApproval}
//             disabled={isSubmitting}
//           >
//             Confirm
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </div>
//   );
// };

// export default EnrollmentForm;

import React, { useState } from "react";
import axios from "axios";
import { Button, Alert, Spinner, Table, Modal } from "react-bootstrap";

const EnrollmentForm = ({
  scheduleId,
  eligibleTrainees = [], // Ensure default value to avoid runtime errors
  refreshData,
  onEnrollSuccess,
}) => {
  const [selectedTrainees, setSelectedTrainees] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [successMessage, setSuccessMessage] = useState(null);

  // Helper function to create payload
  const createPayload = () => {
    return {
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
  };

  // Handle trainee selection
  const handleCheckboxChange = (trainee) => {
    setSelectedTrainees((prevSelected) =>
      prevSelected.some((t) => t.trainee_id === trainee.trainee_id)
        ? prevSelected.filter((t) => t.trainee_id !== trainee.trainee_id)
        : [...prevSelected, trainee]
    );
    setError(null); // Reset error on interaction
  };

  // Handle "Check All" checkbox
  const handleCheckAll = (e) => {
    setSelectedTrainees(e.target.checked ? eligibleTrainees : []);
    setError(null); // Reset error on interaction
  };

  // Confirm and proceed with enrollment
  const confirmEnroll = async () => {
    setShowConfirm(false);

    if (selectedTrainees.length === 0) {
      setError("Please select at least one trainee to enroll.");
      return;
    }

    const payload = createPayload();

    setIsSubmitting(true);
    try {
      const response = await axios.post("/api/enrollments", payload);
      setSuccessMessage(
        response.data.message || "Trainees enrolled successfully!"
      );
      setTimeout(() => setSuccessMessage(null), 5000); // Hide success message after 5 seconds
      setSelectedTrainees([]); // Clear selection after successful enrollment

      refreshData?.(); // Trigger refresh in the parent component if provided
      onEnrollSuccess?.(response.data); // Pass response data to the parent if provided
    } catch (err) {
      console.error("Error enrolling trainees:", err);
      setError("Failed to enroll trainees. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container my-4">
      {/* Success Message */}
      {successMessage && <Alert variant="success">{successMessage}</Alert>}

      {/* Error Message */}
      {error && <Alert variant="danger">{error}</Alert>}

      {eligibleTrainees.length > 0 ? (
        <form>
          <p>
            Selected Trainees: <strong>{selectedTrainees.length}</strong>
          </p>
          <Table striped bordered hover>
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
                    aria-label="Select all trainees"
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
                      aria-label={`Select trainee ${trainee.full_name}`}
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
          </Table>

          <div className="text-end">
            <Button
              variant="primary"
              disabled={isSubmitting || selectedTrainees.length === 0}
              onClick={() => setShowConfirm(true)}
            >
              {isSubmitting ? (
                <>
                  <Spinner
                    animation="border"
                    variant="light"
                    size="sm"
                    className="me-2"
                  />
                  Assigning...
                </>
              ) : (
                "Enroll Trainees"
              )}
            </Button>
          </div>
        </form>
      ) : (
        <Alert variant="info" className="text-center">
          No eligible trainees found.
        </Alert>
      )}

      {/* Confirmation Modal */}
      <Modal
        show={showConfirm}
        onHide={() => setShowConfirm(false)}
        centered
        aria-labelledby="confirm-enroll-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title id="confirm-enroll-modal">
            Confirm Enrollment
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to enroll the selected trainees?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowConfirm(false)}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={confirmEnroll}
            disabled={isSubmitting}
          >
            Confirm
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default EnrollmentForm;
