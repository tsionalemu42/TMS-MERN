// import React, { useState, useEffect } from "react";
// import { Table, Modal, Button } from "react-bootstrap";
// import { FaEdit, FaTrash, FaEye } from "react-icons/fa";
// import axios from "axios"; // Import axios for API requests

// const RequestList = ({ requests, onEdit, onView }) => {
//   const [selectedRequest, setSelectedRequest] = useState(null);
//   const [showModal, setShowModal] = useState(false);
//   const [requestList, setRequestList] = useState(requests);
//   // State for showing the delete confirmation modal and storing the request id to delete
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [requestToDelete, setRequestToDelete] = useState(null);
//   const [showSuccessModal, setShowSuccessModal] = useState(false);
//   const [showErrorModal, setShowErrorModal] = useState(false);
//   const [errorMessage, setErrorMessage] = useState("");

//   // Update local state if parent requests change
//   useEffect(() => {
//     setRequestList(requests);
//   }, [requests]);

//   const handleViewClick = (request) => {
//     setSelectedRequest(request);
//     setShowModal(true);
//   };

//   const handleCloseModal = () => {
//     setSelectedRequest(null);
//     setShowModal(false);
//   };

//   // Called when the delete icon is clicked
//   const handleDeleteClick = (requestId) => {
//     setRequestToDelete(requestId);
//     setShowConfirm(true);
//   };

//   // Called when the user confirms deletion in the custom modal
//   const confirmDelete = async () => {
//     try {
//       // Call the DELETE endpoint that checks for a linked enrollment on the backend
//       await axios.delete(`/api/requests/linked-request/${requestToDelete}`);
//       // Show success modal
//       setShowSuccessModal(true);
//       // Remove the deleted request from local state so that the UI updates immediately
//       setRequestList((prev) =>
//         prev.filter((req) => req._id !== requestToDelete)
//       );
//       // Hide the confirmation modal and reset the requestToDelete state
//       setShowConfirm(false);
//       setRequestToDelete(null);
//     } catch (error) {
//       if (error.response && error.response.status === 400) {
//         setErrorMessage(error.response.data.message);
//         setShowErrorModal(true);
//       } else {
//         setErrorMessage("Error deleting request");
//         setShowErrorModal(true);
//       }
//       console.error("Error deleting request", error);
//       setShowConfirm(false);
//       setRequestToDelete(null);
//     }
//   };

//   return (
//     <>
//       <Table striped bordered hover>
//         <thead>
//           <tr>
//             <th>Organization</th>
//             <th>Request Date (EC)</th>
//             <th>Request Date (GC)</th>
//             <th>Reference Number</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {requestList.map((request) => (
//             <tr key={request._id}>
//               <td>{request.org_id?.org_name_en || "N/A"}</td>
//               <td>{request.request_date_ec}</td>
//               <td>
//                 {new Date(request.request_date_gc).toLocaleDateString("en-US", {
//                   month: "2-digit",
//                   day: "2-digit",
//                   year: "numeric",
//                 })}
//               </td>
//               <td>{request.reference_number}</td>
//               <td>
//                 <FaEdit
//                   className="text-primary me-3"
//                   style={{ cursor: "pointer" }}
//                   title="Edit Request"
//                   onClick={() => onEdit(request)}
//                 />
//                 <FaTrash
//                   className="text-danger me-3"
//                   style={{ cursor: "pointer" }}
//                   title="Delete Request"
//                   onClick={() => handleDeleteClick(request._id)}
//                 />
//                 <FaEye
//                   className="text-info"
//                   style={{ cursor: "pointer" }}
//                   title="View Request"
//                   onClick={() => handleViewClick(request)}
//                 />
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </Table>

//       {/* Custom Confirmation Modal for Deletion */}
//       {showConfirm && (
//         <div className="modal show" style={{ display: "block" }}>
//           <div className="modal-dialog">
//             <div className="modal-content">
//               <div className="modal-header">
//                 <h5 className="modal-title">Confirm Deletion</h5>
//                 <button
//                   type="button"
//                   className="btn-close"
//                   onClick={() => setShowConfirm(false)}
//                 ></button>
//               </div>
//               <div className="modal-body">
//                 Are you sure you want to delete this request?
//               </div>
//               <div className="modal-footer">
//                 <button
//                   className="btn btn-secondary"
//                   onClick={() => setShowConfirm(false)}
//                 >
//                   Cancel
//                 </button>
//                 <button className="btn btn-danger" onClick={confirmDelete}>
//                   Confirm
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Success Modal for successful deletion */}
//       {showSuccessModal && (
//         <div className="modal show" style={{ display: "block" }}>
//           <div className="modal-dialog">
//             <div className="modal-content">
//               <div className="modal-header">
//                 <h5 className="modal-title">Request Successfully Deleted</h5>
//                 <button
//                   type="button"
//                   className="btn-close"
//                   onClick={() => setShowSuccessModal(false)}
//                 ></button>
//               </div>
//               <div className="modal-body">
//                 The request was successfully deleted.
//               </div>
//               <div className="modal-footer">
//                 <button
//                   className="btn btn-secondary"
//                   onClick={() => setShowSuccessModal(false)}
//                 >
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Error Modal for deletion failure */}
//       {showErrorModal && (
//         <div className="modal show" style={{ display: "block" }}>
//           <div className="modal-dialog">
//             <div className="modal-content">
//               <div className="modal-header">
//                 <h5 className="modal-title">Error Deleting Request</h5>
//                 <button
//                   type="button"
//                   className="btn-close"
//                   onClick={() => setShowErrorModal(false)}
//                 ></button>
//               </div>
//               <div className="modal-body">{errorMessage}</div>
//               <div className="modal-footer">
//                 <button
//                   className="btn btn-secondary"
//                   onClick={() => setShowErrorModal(false)}
//                 >
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Modal for Viewing Trainees */}
//       {/* <Modal show={showModal} onHide={handleCloseModal} size="lg">
//         <Modal.Header closeButton>
//           <Modal.Title>List of Requested Trainees</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           {selectedRequest ? (
//             <>
//               <h5>
//                 Organization: {selectedRequest.org_id?.org_name_en || "N/A"}
//               </h5>
//               <h6>Request Date (EC): {selectedRequest.request_date_ec}</h6>
//               <h6>
//                 Request Date (GC):{" "}
//                 {new Date(selectedRequest.request_date_gc).toLocaleDateString(
//                   "en-US",
//                   {
//                     month: "2-digit",
//                     day: "2-digit",
//                     year: "numeric",
//                   }
//                 )}
//               </h6>
//               <h6>Request Reference: {selectedRequest.reference_number}</h6>

//               <h6>Trainees:</h6>
//               <Table striped bordered hover>
//                 <thead>
//                   <tr>
//                     <th>Name</th>
//                     <th>Role</th>
//                     <th>Training Type</th>
//                     <th>Enrollment Status</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {selectedRequest.details.map((detail) => (
//                     <tr key={detail._id}>
//                       <td>
//                         {detail.trainee_id
//                           ? `${detail.trainee_id.first_name.en} ${detail.trainee_id.middle_name.en} ${detail.trainee_id.last_name.en}`
//                           : "N/A"}
//                       </td>
//                       <td>{detail.role_id?.role_name.en || "N/A"}</td>
//                       <td>{detail.training_type}</td>
//                       <td>{detail.enroll_status}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </Table>
//             </>
//           ) : (
//             <p>No trainees found for this request.</p>
//           )}
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={handleCloseModal}>
//             Close
//           </Button>
//         </Modal.Footer>
//       </Modal> */}
//       <Modal show={showModal} onHide={handleCloseModal} size="lg">
//         <Modal.Header closeButton>
//           <Modal.Title>List of Requested Trainees</Modal.Title>
//         </Modal.Header>
//         <Modal.Body style={{ maxHeight: "60vh", overflowY: "auto" }}>
//           {selectedRequest ? (
//             <>
//               <h5>
//                 Organization: {selectedRequest.org_id?.org_name_en || "N/A"}
//               </h5>
//               <h6>Request Date (EC): {selectedRequest.request_date_ec}</h6>
//               <h6>
//                 Request Date (GC):{" "}
//                 {new Date(selectedRequest.request_date_gc).toLocaleDateString(
//                   "en-US",
//                   {
//                     month: "2-digit",
//                     day: "2-digit",
//                     year: "numeric",
//                   }
//                 )}
//               </h6>
//               <h6>Request Reference: {selectedRequest.reference_number}</h6>

//               {/* Display the number of trainees */}
//               <h6>Trainees : ({selectedRequest.details.length})</h6>

//               <Table striped bordered hover>
//                 <thead>
//                   <tr>
//                     <th>No.</th>
//                     <th>Name</th>
//                     <th style={{ width: "auto", whiteSpace: "nowrap" }}>
//                       Role
//                     </th>
//                     <th>Training Type</th>
//                     <th> Status</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {selectedRequest.details.map((detail, index) => (
//                     <tr key={detail._id}>
//                       <td>{index + 1}</td>
//                       <td>
//                         {detail.trainee_id
//                           ? `${detail.trainee_id.first_name.en} ${detail.trainee_id.middle_name.en} ${detail.trainee_id.last_name.en}`
//                           : "N/A"}
//                       </td>
//                       <td>{detail.role_id?.role_name.en || "N/A"}</td>
//                       <td>{detail.training_type}</td>
//                       <td>{detail.enroll_status}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </Table>
//             </>
//           ) : (
//             <p>No trainees found for this request.</p>
//           )}
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={handleCloseModal}>
//             Close
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </>
//   );
// };

// export default RequestList;

import React, { useState, useEffect } from "react";
import { Table, Modal, Button, Pagination, Alert } from "react-bootstrap";
import { FaEdit, FaTrash, FaEye } from "react-icons/fa";
import axios from "axios";

const RequestList = ({ requests, onEdit, onView }) => {
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [requestList, setRequestList] = useState(requests);
  const [showConfirm, setShowConfirm] = useState(false);
  const [requestToDelete, setRequestToDelete] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Update local state if parent requests change
  useEffect(() => {
    setRequestList(requests);
    setCurrentPage(1); // Reset page when requests change
  }, [requests]);

  const handleViewClick = (request) => {
    setSelectedRequest(request);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setSelectedRequest(null);
    setShowModal(false);
  };

  const handleDeleteClick = (requestId) => {
    setRequestToDelete(requestId);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(`/api/requests/linked-request/${requestToDelete}`);
      setShowSuccessModal(true);
      setRequestList((prev) =>
        prev.filter((req) => req._id !== requestToDelete)
      );
      setShowConfirm(false);
      setRequestToDelete(null);
    } catch (error) {
      if (error.response && error.response.status === 400) {
        setErrorMessage(error.response.data.message);
        setShowErrorModal(true);
      } else {
        setErrorMessage("Error deleting request");
        setShowErrorModal(true);
      }
      console.error("Error deleting request", error);
      setShowConfirm(false);
      setRequestToDelete(null);
    }
  };

  // Calculate pagination values
  const totalPages = Math.ceil(requestList.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = requestList.slice(indexOfFirstItem, indexOfLastItem);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const renderPaginationItems = () => {
    let items = [];
    for (let number = 1; number <= totalPages; number++) {
      items.push(
        <Pagination.Item
          key={number}
          active={number === currentPage}
          onClick={() => paginate(number)}
        >
          {number}
        </Pagination.Item>
      );
    }
    return items;
  };

  return (
    <>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Organization</th>
            <th>Request Date (EC)</th>
            <th>Request Date (GC)</th>
            <th>Reference Number</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {currentItems.map((request) => (
            <tr key={request._id}>
              <td>{request.org_id?.org_name_en || "N/A"}</td>
              <td>{request.request_date_ec}</td>
              <td>
                {new Date(request.request_date_gc).toLocaleDateString("en-US", {
                  month: "2-digit",
                  day: "2-digit",
                  year: "numeric",
                })}
              </td>
              <td>{request.reference_number}</td>
              <td>
                <FaEdit
                  className="text-primary me-3"
                  style={{ cursor: "pointer" }}
                  title="Edit Request"
                  onClick={() => onEdit(request)}
                />
                <FaTrash
                  className="text-danger me-3"
                  style={{ cursor: "pointer" }}
                  title="Delete Request"
                  onClick={() => handleDeleteClick(request._id)}
                />
                <FaEye
                  className="text-info"
                  style={{ cursor: "pointer" }}
                  title="View Request"
                  onClick={() => handleViewClick(request)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {totalPages > 1 && (
        <Pagination className="justify-content-center">
          {renderPaginationItems()}
        </Pagination>
      )}

      {/* Custom Confirmation Modal for Deletion */}
      {showConfirm && (
        <div className="modal show" style={{ display: "block" }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Deletion</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowConfirm(false)}
                ></button>
              </div>
              <div className="modal-body">
                Are you sure you want to delete this request?
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowConfirm(false)}
                >
                  Cancel
                </button>
                <button className="btn btn-danger" onClick={confirmDelete}>
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal for successful deletion */}
      {showSuccessModal && (
        <div className="modal show" style={{ display: "block" }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Request Successfully Deleted</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowSuccessModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                The request was successfully deleted.
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowSuccessModal(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Error Modal for deletion failure */}
      {showErrorModal && (
        <div className="modal show" style={{ display: "block" }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Error Deleting Request</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowErrorModal(false)}
                ></button>
              </div>
              <div className="modal-body">{errorMessage}</div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowErrorModal(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal for Viewing Trainees */}
      <Modal show={showModal} onHide={handleCloseModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>List of Requested Trainees</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ maxHeight: "60vh", overflowY: "auto" }}>
          {selectedRequest ? (
            <>
              <h5>
                Organization: {selectedRequest.org_id?.org_name_en || "N/A"}
              </h5>
              <h6>Request Date (EC): {selectedRequest.request_date_ec}</h6>
              <h6>
                Request Date (GC):{" "}
                {new Date(selectedRequest.request_date_gc).toLocaleDateString(
                  "en-US",
                  {
                    month: "2-digit",
                    day: "2-digit",
                    year: "numeric",
                  }
                )}
              </h6>
              <h6>Request Reference: {selectedRequest.reference_number}</h6>
              <h6>Trainees : ({selectedRequest.details.length})</h6>
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>No.</th>
                    <th>Name</th>
                    <th style={{ width: "auto", whiteSpace: "nowrap" }}>
                      Role
                    </th>
                    <th>Training Type</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedRequest.details.map((detail, index) => (
                    <tr key={detail._id}>
                      <td>{index + 1}</td>
                      <td>
                        {detail.trainee_id
                          ? `${detail.trainee_id.first_name.en} ${detail.trainee_id.middle_name.en} ${detail.trainee_id.last_name.en}`
                          : "N/A"}
                      </td>
                      <td>{detail.role_id?.role_name.en || "N/A"}</td>
                      <td>{detail.training_type}</td>
                      <td>{detail.enroll_status}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </>
          ) : (
            <p>No trainees found for this request.</p>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default RequestList;
