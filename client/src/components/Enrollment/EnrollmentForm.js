// import React, { useState } from "react";
// import axios from "axios";
// import { Button, Alert, Spinner, Table, Modal } from "react-bootstrap";

// const EnrollmentForm = ({
//   scheduleId,
//   eligibleTrainees = [], // Ensure default value to avoid runtime errors
//   refreshData,
//   onEnrollSuccess,
// }) => {
//   const [selectedTrainees, setSelectedTrainees] = useState([]);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [error, setError] = useState(null);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [successMessage, setSuccessMessage] = useState(null);

//   // Helper function to create payload
//   const createPayload = () => {
//     return {
//       schedule_id: scheduleId,
//       requests: selectedTrainees.reduce((acc, trainee) => {
//         const existingRequest = acc.find(
//           (req) => req.request_id === trainee.request_id
//         );
//         if (existingRequest) {
//           existingRequest.trainees.push({
//             trainee_id: trainee.trainee_id,
//             status: trainee.status || "Pending", // Set to Pending by default
//             certificate_status: trainee.certificate_status || "Not Issued",
//           });
//         } else {
//           acc.push({
//             request_id: trainee.request_id,
//             trainees: [
//               {
//                 trainee_id: trainee.trainee_id,
//                 status: trainee.status || "Pending", // Set to Pending by default
//                 certificate_status: trainee.certificate_status || "Not Issued",
//               },
//             ],
//           });
//         }
//         return acc;
//       }, []),
//     };
//   };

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

//   // Confirm and proceed with enrollment
//   const confirmEnroll = async () => {
//     setShowConfirm(false);

//     if (selectedTrainees.length === 0) {
//       setError("Please select at least one trainee to enroll.");
//       return;
//     }

//     const payload = createPayload();

//     setIsSubmitting(true);
//     try {
//       const response = await axios.post("/api/enrollments", payload);
//       setSuccessMessage(
//         response.data.message || "Trainees enrolled successfully!"
//       );
//       setTimeout(() => setSuccessMessage(null), 5000); // Hide success message after 5 seconds
//       setSelectedTrainees([]); // Clear selection after successful enrollment

//       refreshData?.(); // Trigger refresh in the parent component if provided
//       onEnrollSuccess?.(response.data); // Pass response data to the parent if provided
//     } catch (err) {
//       console.error("Error enrolling trainees:", err);
//       setError("Failed to enroll trainees. Please try again.");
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
//                   Assigning...
//                 </>
//               ) : (
//                 "Enroll Trainees"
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
//         aria-labelledby="confirm-enroll-modal"
//       >
//         <Modal.Header closeButton>
//           <Modal.Title id="confirm-enroll-modal">
//             Confirm Enrollment
//           </Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           Are you sure you want to enroll the selected trainees?
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={() => setShowConfirm(false)}>
//             Cancel
//           </Button>
//           <Button
//             variant="primary"
//             onClick={confirmEnroll}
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
  eligibleTrainees = [], // Default to avoid runtime errors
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
        // Update default status to "Enrolled" to match allowed enum values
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
    setError(null);
  };

  // Confirm and proceed with enrollment
  const confirmEnroll = async () => {
    setShowConfirm(false);

    if (selectedTrainees.length === 0) {
      setError("Please select at least one trainee to enroll.");
      return;
    }

    const payload = createPayload();
    console.log("Payload:", payload); // Debug: verify payload structure

    setIsSubmitting(true);
    try {
      const response = await axios.post("/api/enrollments", payload);
      setSuccessMessage(
        response.data.message || "Trainees enrolled successfully!"
      );
      setTimeout(() => setSuccessMessage(null), 5000);
      setSelectedTrainees([]);

      refreshData?.();
      onEnrollSuccess?.(response.data);
    } catch (err) {
      console.error("Error enrolling trainees:", err);
      setError("Failed to enroll trainees. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container my-4">
      {successMessage && <Alert variant="success">{successMessage}</Alert>}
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
