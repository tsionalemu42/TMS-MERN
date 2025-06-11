// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import RequestForm from "../components/Request/RequestForm";
// import RequestList from "../components/Request/RequestList";
// import { Modal as BootstrapModal, Button } from "react-bootstrap";

// const RequestPage = () => {
//   const [requests, setRequests] = useState([]);
//   const [currentRequest, setCurrentRequest] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedOrganization, setSelectedOrganization] = useState(null); // For storing selected organization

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
//       setCurrentRequest(null); // Clear form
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
//     setCurrentRequest(null); // Reset after closing
//   };

//   // Function to handle the organization selection
//   const handleOrganizationChange = (organization) => {
//     setSelectedOrganization(organization);
//   };

//   return (
//     <div className="content-wrapper">
//       <section className="content">
//         <div className="container-fluid">
//           <div className="row">
//             <div className="col-md-12">
//               <div className="card">
//                 <div className="card-header">
//                   <h3 className="card-title text-center">
//                     Request Registration
//                   </h3>
//                 </div>
//                 <div className="card-body">
//                   {/* Request Form */}
//                   <RequestForm
//                     onSubmit={handleRequestSubmit}
//                     currentRequest={currentRequest}
//                     clearForm={!currentRequest} // Add clearForm prop to reset fields
//                     selectedOrganization={selectedOrganization} // Pass selected organization to the RequestForm
//                     onOrganizationChange={handleOrganizationChange} // Optional: Add an organization selection handler
//                   />

//                   {/* Requests List */}
//                   <h4 className="mt-4">Requests List</h4>
//                   <RequestList
//                     requests={requests}
//                     onEdit={handleEditClick}
//                     onDelete={handleDeleteClick}
//                     onView={handleShowModal}
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Modal for Viewing Request Details */}
//       <BootstrapModal show={isModalOpen} onHide={handleCloseModal}>
//         <BootstrapModal.Header closeButton>
//           <BootstrapModal.Title>Request Details</BootstrapModal.Title>
//         </BootstrapModal.Header>
//         <BootstrapModal.Body>
//           {currentRequest ? (
//             <>
//               <p>
//                 <strong>Reference Number:</strong>{" "}
//                 {currentRequest.reference_number}
//               </p>
//               <p>
//                 <strong>Request Date (EC):</strong>{" "}
//                 {currentRequest.request_date_ec}
//               </p>
//               <p>
//                 <strong>Request Date (GC):</strong>{" "}
//                 {new Date(currentRequest.request_date_gc).toLocaleDateString()}
//               </p>
//               <p>
//                 <strong>Status:</strong>{" "}
//                 {currentRequest.enroll_status || "Pending"}
//               </p>
//               {selectedOrganization && (
//                 <p>
//                   <strong>Organization:</strong> {selectedOrganization.name}{" "}
//                   {/* Assuming the organization has a name field */}
//                 </p>
//               )}
//             </>
//           ) : (
//             <p>No request details available.</p>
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
import RequestForm from "../components/Request/RequestForm";
import RequestList from "../components/Request/RequestList";
import { Modal as BootstrapModal, Button } from "react-bootstrap";

const RequestPage = () => {
  const [requests, setRequests] = useState([]);
  const [currentRequest, setCurrentRequest] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOrganization, setSelectedOrganization] = useState(null);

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

  // const handleRequestSubmit = async (request) => {
  //   try {
  //     if (currentRequest && currentRequest._id) {
  //       // Update existing request (PATCH)
  //       const response = await axios.patch(
  //         `/api/requests/${currentRequest._id}`,
  //         request
  //       );
  //       // Update the request in the local state
  //       setRequests((prev) =>
  //         prev.map((r) => (r._id === currentRequest._id ? response.data : r))
  //       );
  //     } else {
  //       // Create new request (POST)
  //       const response = await axios.post("/api/requests", request);
  //       // Prepend the new request to the local state so it appears at the top
  //       setRequests((prev) => [response.data, ...prev]);
  //     }
  //     // Clear the current request form
  //     fetchRequests();
  //     setCurrentRequest(null);
  //   } catch (error) {
  //     console.error("Error submitting request:", error);
  //   }
  // };

  const handleRequestSubmit = async (request) => {
    try {
      if (currentRequest && currentRequest._id) {
        await axios.patch(`/api/requests/${currentRequest._id}`, request);
      } else {
        await axios.post("/api/requests", request);
      }
      // Re-fetch requests from the backend so the new list is loaded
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
      setRequests((prev) => prev.filter((req) => req._id !== id));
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
    setCurrentRequest(null);
  };

  const handleOrganizationChange = (organization) => {
    setSelectedOrganization(organization);
  };

  return (
    <div className="content-wrapper">
      <section className="content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-12">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title text-center">
                    Request Registration
                  </h3>
                </div>
                <div className="card-body">
                  {/* Request Form */}
                  <RequestForm
                    onSubmit={handleRequestSubmit}
                    currentRequest={currentRequest}
                    selectedOrganization={selectedOrganization}
                    onOrganizationChange={handleOrganizationChange}
                  />

                  {/* Requests List */}
                  <h4 className="mt-4">Requests List</h4>
                  <RequestList
                    requests={requests}
                    onEdit={handleEditClick}
                    onDelete={handleDeleteClick}
                    onView={handleShowModal}
                    onRefresh={fetchRequests}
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
          {currentRequest ? (
            <>
              <p>
                <strong>Reference Number:</strong>{" "}
                {currentRequest.reference_number}
              </p>
              <p>
                <strong>Request Date (EC):</strong>{" "}
                {currentRequest.request_date_ec}
              </p>
              <p>
                <strong>Request Date (GC):</strong>{" "}
                {new Date(currentRequest.request_date_gc).toLocaleDateString()}
              </p>
              <p>
                <strong>Status:</strong>{" "}
                {currentRequest.enroll_status || "Pending"}
              </p>
              {selectedOrganization && (
                <p>
                  <strong>Organization:</strong> {selectedOrganization.name}
                </p>
              )}
            </>
          ) : (
            <p>No request details available.</p>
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
