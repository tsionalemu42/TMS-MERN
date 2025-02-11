// import React, { useState } from "react";
// import { Table, Button, Modal } from "react-bootstrap";

// const RequestList = ({ requests, onEdit, onDelete, onView }) => {
//   const [selectedRequest, setSelectedRequest] = useState(null);
//   const [showModal, setShowModal] = useState(false);

//   const handleViewClick = (request) => {
//     setSelectedRequest(request);
//     setShowModal(true);
//   };

//   const handleCloseModal = () => {
//     setSelectedRequest(null);
//     setShowModal(false);
//   };

//   return (
//     <>
//       <Table striped bordered hover>
//         <thead>
//           <tr>
//             <th>Organization</th>
//             <th>Request Date</th>
//             <th>Reference Number</th>

//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {requests.map((request) => (
//             <tr key={request._id}>
//               <td>{request.org_id?.org_name_eng || "N/A"}</td>
//               <td>{new Date(request.request_date).toLocaleDateString()}</td>
//               <td>{request.reference_number}</td>

//               <td>
//                 <Button variant="primary" onClick={() => onEdit(request)}>
//                   Edit
//                 </Button>
//                 <Button
//                   variant="danger"
//                   onClick={() => onDelete(request._id)}
//                   style={{ marginLeft: "10px" }}
//                 >
//                   Delete
//                 </Button>
//                 <Button
//                   variant="info"
//                   onClick={() => handleViewClick(request)}
//                   style={{ marginLeft: "10px" }}
//                 >
//                   View
//                 </Button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </Table>

//       {/* Modal for Viewing Trainees */}
//       <Modal show={showModal} onHide={handleCloseModal} size="lg">
//         <Modal.Header closeButton>
//           <Modal.Title>List of Requested Trainees</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           {selectedRequest ? (
//             <>
//               <h5>Organization: {selectedRequest.org_id?.org_name_eng}</h5>
//               <h6>
//                 Request Date:{" "}
//                 {new Date(selectedRequest.request_date).toLocaleDateString()}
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
//                       <td>{detail.role_id?.role_name || "N/A"}</td>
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

import React, { useState } from "react";
import { Table, Modal, Button } from "react-bootstrap";
import { FaEdit, FaTrash, FaEye } from "react-icons/fa";

const RequestList = ({ requests, onEdit, onDelete, onView }) => {
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleViewClick = (request) => {
    setSelectedRequest(request);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setSelectedRequest(null);
    setShowModal(false);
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
          {requests.map((request) => (
            <tr key={request._id}>
              <td>{request.org_id?.org_name_eng || "N/A"}</td>
              <td>{request.request_date_ec}</td>
              <td>{new Date(request.request_date_gc).toLocaleDateString('en-US', {
                  month: "2-digit",
                  day: "2-digit",
                  year: "numeric",
                })}</td>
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
                  onClick={() => onDelete(request._id)}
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

      {/* Modal for Viewing Trainees */}
      <Modal show={showModal} onHide={handleCloseModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>List of Requested Trainees</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedRequest ? (
            <>
              <h5>Organization: {selectedRequest.org_id?.org_name_eng}</h5>
              <h6>
                Request Date (EC):{" "}
                {selectedRequest.request_date_ec}
              </h6>
              <h6>
                Request Date (GC):{" "}
                {new Date(selectedRequest.request_date_gc).toLocaleDateString('en-US', {
                  month: "2-digit",
                  day: "2-digit",
                  year: "numeric",
                })}
              </h6>
              <h6>Request Reference: {selectedRequest.reference_number}</h6>

              <h6>Trainees:</h6>
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Role</th>
                    <th>Training Type</th>
                    <th>Enrollment Status</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedRequest.details.map((detail) => (
                    <tr key={detail._id}>
                      <td>
                        {detail.trainee_id
                          ? `${detail.trainee_id.first_name.en} ${detail.trainee_id.middle_name.en} ${detail.trainee_id.last_name.en}`
                          : "N/A"}
                      </td>
                      <td>{detail.role_id?.role_name || "N/A"}</td>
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
