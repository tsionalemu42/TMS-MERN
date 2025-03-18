// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const CertificatePerTrainee = () => {
//   const [certificateData, setCertificateData] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [filters, setFilters] = useState({
//     fullName: "",
//     organization: "",
//     phone: "",
//     status: "",
//   });

//   useEffect(() => {
//     const fetchCertificateData = async () => {
//       setLoading(true);
//       setError(null);
//       try {
//         const response = await axios.get(
//           "/api/enrollments/allcompleted-trainee"
//         );
//         if (response.data.message) {
//           setError(response.data.message);
//           setCertificateData(null);
//         } else {
//           setCertificateData(response.data);
//         }
//       } catch (err) {
//         console.error("Error fetching certificate data:", err);
//         setError("An error occurred while fetching data.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCertificateData();
//   }, []);

//   const handleFilterChange = (e) => {
//     setFilters({ ...filters, [e.target.name]: e.target.value });
//   };

//   // Filter the completed trainees
//   const filteredTrainees =
//     certificateData && certificateData.completedTrainees
//       ? certificateData.completedTrainees.filter((trainee) => {
//           return (
//             trainee.fullName
//               .toLowerCase()
//               .includes(filters.fullName.toLowerCase()) &&
//             trainee.organization
//               .toLowerCase()
//               .includes(filters.organization.toLowerCase()) &&
//             trainee.phone.includes(filters.phone) &&
//             trainee.certificate_status
//               .toLowerCase()
//               .includes(filters.status.toLowerCase())
//           );
//         })
//       : [];

//   return (
//     <div className="container p-3">
//       <h4 className="mb-3">Completed Trainees</h4>
//       {loading && <p>Loading certificate data...</p>}
//       {error && <p className="text-danger">{error}</p>}
//       {certificateData && (
//         <div className="table-responsive">
//           <table className="table table-striped">
//             <thead>
//               <tr>
//                 <th>No</th>
//                 <th>
//                   Full Name
//                   <input
//                     type="text"
//                     className="form-control form-control-sm"
//                     placeholder="Filter"
//                     name="fullName"
//                     value={filters.fullName}
//                     onChange={handleFilterChange}
//                   />
//                 </th>
//                 <th>
//                   Organization
//                   <input
//                     type="text"
//                     className="form-control form-control-sm"
//                     placeholder="Filter"
//                     name="organization"
//                     value={filters.organization}
//                     onChange={handleFilterChange}
//                   />
//                 </th>
//                 <th>
//                   Phone
//                   <input
//                     type="text"
//                     className="form-control form-control-sm"
//                     placeholder="Filter"
//                     name="phone"
//                     value={filters.phone}
//                     onChange={handleFilterChange}
//                   />
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredTrainees.length > 0 ? (
//                 filteredTrainees.map((trainee, index) => (
//                   <tr key={trainee.traineeId}>
//                     <td>{index + 1}</td>
//                     <td>{trainee.fullName}</td>
//                     <td>{trainee.organization}</td>
//                     <td>{trainee.phone}</td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="6" className="text-center">
//                     No matching trainees found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CertificatePerTrainee;

import React, { useState, useEffect } from "react";
import axios from "axios";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import TraineeScheduleHistory from "../Trainee/TraineeScheduleHistory";

const CertificatePerTrainee = () => {
  const [certificateData, setCertificateData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedTrainee, setSelectedTrainee] = useState(null);
  const [showHistoryModal, setShowHistoryModal] = useState(false);

  const [filters, setFilters] = useState({
    fullName: "",
    organization: "",
    phone: "",
    status: "",
  });

  useEffect(() => {
    const fetchCertificateData = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(
          "/api/enrollments/allcompleted-trainee"
        );
        if (response.data.message) {
          setError(response.data.message);
          setCertificateData(null);
        } else {
          setCertificateData(response.data);
        }
      } catch (err) {
        console.error("Error fetching certificate data:", err);
        setError("An error occurred while fetching data.");
      } finally {
        setLoading(false);
      }
    };

    fetchCertificateData();
  }, []);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  // Open the modal when a row is clicked
  const handleRowClick = (trainee) => {
    setSelectedTrainee(trainee);
    setShowHistoryModal(true);
  };

  // Close the modal
  const handleCloseModal = () => {
    setShowHistoryModal(false);
    setSelectedTrainee(null);
  };

  // Filter the completed trainees
  const filteredTrainees =
    certificateData && certificateData.completedTrainees
      ? certificateData.completedTrainees.filter((trainee) => {
          return (
            trainee.fullName
              .toLowerCase()
              .includes(filters.fullName.toLowerCase()) &&
            trainee.organization
              .toLowerCase()
              .includes(filters.organization.toLowerCase()) &&
            trainee.phone.includes(filters.phone) &&
            trainee.certificate_status
              .toLowerCase()
              .includes(filters.status.toLowerCase())
          );
        })
      : [];

  return (
    <div className="container p-3">
      <h4 className="mb-3">Completed Trainees</h4>
      {loading && <p>Loading certificate data...</p>}
      {error && <p className="text-danger">{error}</p>}
      {certificateData && (
        <div className="table-responsive">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>No</th>
                <th>
                  Full Name
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Filter"
                    name="fullName"
                    value={filters.fullName}
                    onChange={handleFilterChange}
                  />
                </th>
                <th>
                  Organization
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Filter"
                    name="organization"
                    value={filters.organization}
                    onChange={handleFilterChange}
                  />
                </th>
                <th>
                  Phone
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Filter"
                    name="phone"
                    value={filters.phone}
                    onChange={handleFilterChange}
                  />
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredTrainees.length > 0 ? (
                filteredTrainees.map((trainee, index) => (
                  <tr
                    key={trainee.traineeId}
                    style={{ cursor: "pointer" }}
                    onClick={() => handleRowClick(trainee)}
                  >
                    <td>{index + 1}</td>
                    <td>{trainee.fullName}</td>
                    <td>{trainee.organization}</td>
                    <td>{trainee.phone}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center">
                    No matching trainees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Training History Modal */}
      <Modal
        show={showHistoryModal}
        onHide={handleCloseModal}
        centered
        size="xl"
        aria-labelledby="training-history-modal"
      >
        <Modal.Header closeButton className="py-2 px-3">
          <Modal.Title
            id="training-history-modal"
            style={{ fontSize: "1.2rem", fontWeight: "bold" }}
          >
            Training History for{" "}
            {selectedTrainee ? selectedTrainee.fullName : ""}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedTrainee && (
            <TraineeScheduleHistory traineeId={selectedTrainee.traineeId} />
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default CertificatePerTrainee;
