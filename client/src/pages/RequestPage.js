// // src/pages/RequestPage.js
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import RequestForm from "../components/Request/RequestForm";
// //import TraineeScheduleHistory from "../components/Trainee/TraineeScheduleHistory"; // Importing the TraineeScheduleHistory component

// const RequestPage = () => {
//   const [requests, setRequests] = useState([]);
//   const [currentRequest, setCurrentRequest] = useState(null);

//   useEffect(() => {
//     fetchRequests();
//   }, []);

//   const fetchRequests = async () => {
//     try {
//       const response = await axios.get("/api/requests");
//       setRequests(response.data);
//     } catch (error) {
//       console.error("Error fetching requests:", error);
//     }
//   };

//   const handleRequestSubmit = async (request) => {
//     try {
//       if (currentRequest) {
//         await axios.patch(`/api/requests/${currentRequest._id}`, request);
//       } else {
//         await axios.post("/api/requests", request);
//       }
//       fetchRequests();
//       setCurrentRequest(null);
//     } catch (error) {
//       console.error("Error submitting request:", error);
//     }
//   };

//   const handleEditClick = (request) => {
//     setCurrentRequest(request);
//   };

//   const handleDeleteClick = async (id) => {
//     try {
//       await axios.delete(`/api/requests/${id}`);
//       fetchRequests();
//     } catch (error) {
//       console.error("Error deleting request:", error);
//     }
//   };

//   return (
//     <div>
//       {/* <h1>Trainee Search</h1>
//       <TraineeScheduleHistory /> Adding TraineeScheduleHistory component */}
//       <h1>Request Management</h1>
//       <RequestForm
//         onSubmit={handleRequestSubmit}
//         currentRequest={currentRequest}
//       />
//       <h2>Requests List</h2>
//       <ul>
//         {requests.map((request) => (
//           <li key={request._id}>
//             {request.reference_number} -{" "}
//             {new Date(request.request_date).toLocaleDateString()}
//             <button onClick={() => handleEditClick(request)}>Edit</button>
//             <button onClick={() => handleDeleteClick(request._id)}>
//               Delete
//             </button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default RequestPage;

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import RequestForm from "../components/Request/RequestForm"; // Import RequestForm for submitting requests
// import Modal from "react-modal"; // Import Modal for confirmation dialogs or request details
// import { Button, Table, Modal as BootstrapModal } from "react-bootstrap"; // Using React Bootstrap for UI components

// const RequestPage = () => {
//   const [requests, setRequests] = useState([]);
//   const [currentRequest, setCurrentRequest] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false); // Modal state to show request details

//   useEffect(() => {
//     fetchRequests();
//   }, []);

//   const fetchRequests = async () => {
//     try {
//       const response = await axios.get("/api/requests");
//       setRequests(response.data);
//     } catch (error) {
//       console.error("Error fetching requests:", error);
//     }
//   };

//   const handleRequestSubmit = async (request) => {
//     try {
//       if (currentRequest) {
//         await axios.patch(`/api/requests/${currentRequest._id}`, request);
//       } else {
//         await axios.post("/api/requests", request);
//       }
//       fetchRequests();
//       setCurrentRequest(null); // Reset current request after submit
//     } catch (error) {
//       console.error("Error submitting request:", error);
//     }
//   };

//   const handleEditClick = (request) => {
//     setCurrentRequest(request);
//   };

//   const handleDeleteClick = async (id) => {
//     try {
//       await axios.delete(`/api/requests/${id}`);
//       fetchRequests();
//     } catch (error) {
//       console.error("Error deleting request:", error);
//     }
//   };

//   const handleShowModal = (request) => {
//     setCurrentRequest(request);
//     setIsModalOpen(true);
//   };

//   const handleCloseModal = () => {
//     setIsModalOpen(false);
//   };

//   return (
//     <div>
//       <h1>Request Management</h1>

//       {/* Request Form */}
//       <RequestForm
//         onSubmit={handleRequestSubmit}
//         currentRequest={currentRequest}
//       />

//       {/* Requests List */}
//       <h2>Requests List</h2>
//       <Table striped bordered hover>
//         <thead>
//           <tr>
//             <th>Reference Number</th>
//             <th>Request Date</th>
//             <th>Status</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {requests.map((request) => (
//             <tr key={request._id}>
//               <td>{request.reference_number}</td>
//               <td>{new Date(request.request_date).toLocaleDateString()}</td>
//               <td>{request.enroll_status || "Pending"}</td>
//               <td>
//                 <Button
//                   variant="primary"
//                   onClick={() => handleEditClick(request)}
//                 >
//                   Edit
//                 </Button>
//                 <Button
//                   variant="danger"
//                   onClick={() => handleDeleteClick(request._id)}
//                   style={{ marginLeft: "10px" }}
//                 >
//                   Delete
//                 </Button>
//                 <Button
//                   variant="info"
//                   onClick={() => handleShowModal(request)}
//                   style={{ marginLeft: "10px" }}
//                 >
//                   View
//                 </Button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </Table>

//       {/* Modal to view details of request */}
//       <BootstrapModal show={isModalOpen} onHide={handleCloseModal}>
//         <BootstrapModal.Header closeButton>
//           <BootstrapModal.Title>Request Details</BootstrapModal.Title>
//         </BootstrapModal.Header>
//         <BootstrapModal.Body>
//           {currentRequest && (
//             <>
//               <p>
//                 <strong>Reference Number:</strong>{" "}
//                 {currentRequest.reference_number}
//               </p>
//               <p>
//                 <strong>Request Date:</strong>{" "}
//                 {new Date(currentRequest.request_date).toLocaleDateString()}
//               </p>
//               <p>
//                 <strong>Status:</strong>{" "}
//                 {currentRequest.enroll_status || "Pending"}
//               </p>
//               {/* Add any additional request details here */}
//             </>
//           )}
//         </BootstrapModal.Body>
//         <BootstrapModal.Footer>
//           <Button variant="secondary" onClick={handleCloseModal}>
//             Close
//           </Button>
//         </BootstrapModal.Footer>
//       </BootstrapModal>
//     </div>
//   );
// };

// export default RequestPage;

import React, { useState, useEffect } from "react";
import axios from "axios";
import RequestForm from "../components/Request/RequestForm"; // Import RequestForm
import RequestList from "../components/Request/RequestList"; // Import RequestList
import { Modal as BootstrapModal, Button } from "react-bootstrap";

const RequestPage = () => {
  const [requests, setRequests] = useState([]);
  const [currentRequest, setCurrentRequest] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await axios.get("/api/requests");
      setRequests(response.data);
    } catch (error) {
      console.error("Error fetching requests:", error);
    }
  };

  const handleRequestSubmit = async (request) => {
    try {
      if (currentRequest) {
        await axios.patch(`/api/requests/${currentRequest._id}`, request);
      } else {
        await axios.post("/api/requests", request);
      }
      fetchRequests();
      setCurrentRequest(null);
    } catch (error) {
      console.error("Error submitting request:", error);
    }
  };

  const handleEditClick = (request) => {
    setCurrentRequest(request);
  };

  const handleDeleteClick = async (id) => {
    try {
      await axios.delete(`/api/requests/${id}`);
      fetchRequests();
    } catch (error) {
      console.error("Error deleting request:", error);
    }
  };

  const handleShowModal = (request) => {
    setCurrentRequest(request);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="content-wrapper">
      <section className="content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-12">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title" align ="center">Request Registration </h3>
                </div>
                <div className="card-body">
                  {/* Request Form */}
                  <RequestForm
                    onSubmit={handleRequestSubmit}
                    currentRequest={currentRequest}
                  />

                  {/* Requests List */}
                  <h4 className="mt-4">Requests List</h4>
                  <RequestList
                    requests={requests}
                    onEdit={handleEditClick}
                    onDelete={handleDeleteClick}
                    onView={handleShowModal}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal for Viewing Request Details */}
      <BootstrapModal show={isModalOpen} onHide={handleCloseModal}>
        <BootstrapModal.Header closeButton>
          <BootstrapModal.Title>Request Details</BootstrapModal.Title>
        </BootstrapModal.Header>
        <BootstrapModal.Body>
          {currentRequest && (
            <>
              <p>
                <strong>Reference Number:</strong>{" "}
                {currentRequest.reference_number}
              </p>
              <p>
                <strong>Request Date:</strong>{" "}
                {new Date(currentRequest.request_date).toLocaleDateString()}
              </p>
              <p>
                <strong>Status:</strong>{" "}
                {currentRequest.enroll_status || "Pending"}
              </p>
            </>
          )}
        </BootstrapModal.Body>
        <BootstrapModal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
        </BootstrapModal.Footer>
      </BootstrapModal>
    </div>
  );
};

export default RequestPage;
