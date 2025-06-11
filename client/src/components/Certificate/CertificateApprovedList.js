// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { Modal, Button } from "react-bootstrap";

// const CertificateApprovedList = () => {
//   const [years, setYears] = useState([]);
//   const [selectedYear, setSelectedYear] = useState("");
//   const [issuedTrainees, setIssuedTrainees] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [selectedRows, setSelectedRows] = useState({});
//   const [showModal, setShowModal] = useState(false);
//   const [modalSchedule, setModalSchedule] = useState("");
//   const [selectedTraineesCount, setSelectedTraineesCount] = useState(0);

//   useEffect(() => {
//     const fetchYears = async () => {
//       try {
//         const response = await axios.get("/api/enrollments/years");
//         setYears(response.data.years || []);
//       } catch (err) {
//         setError("Error fetching years.");
//       }
//     };
//     fetchYears();
//   }, []);

//   const fetchIssuedTrainees = async (year) => {
//     setLoading(true);
//     setError(null);
//     try {
//       const token =
//         sessionStorage.getItem("token") || localStorage.getItem("token");
//       if (!token) {
//         setError("You are not logged in. Please log in to view trainees.");
//         return;
//       }
//       const response = await axios.get(
//         `/api/enrollments/issued-trainees/${year}`,
//         {
//           headers: { Authorization: `Bearer ${token}` }, // Add this header to include the token
//         }
//       );
//       const data = response.data.issuedTrainees;
//       const groupedData = data.reduce((acc, trainee) => {
//         const schedule = trainee.schedule;
//         if (!acc[schedule]) acc[schedule] = [];
//         acc[schedule].push(trainee);
//         return acc;
//       }, {});
//       setIssuedTrainees(groupedData);
//       setSelectedRows({});
//     } catch (err) {
//       setError("Error fetching issued trainees.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleYearChange = (e) => {
//     const year = e.target.value;
//     setSelectedYear(year);
//     if (year) {
//       fetchIssuedTrainees(year);
//     } else {
//       setIssuedTrainees({});
//     }
//   };

//   const handleCheckboxChange = (schedule, traineeId) => {
//     setSelectedRows((prevSelected) => {
//       const updated = { ...prevSelected };

//       if (!updated[schedule]) {
//         updated[schedule] = {};
//       } else {
//         updated[schedule] = { ...prevSelected[schedule] };
//       }

//       if (updated[schedule][traineeId]) {
//         delete updated[schedule][traineeId];
//       } else {
//         updated[schedule][traineeId] = true;
//       }

//       return updated;
//     });
//   };

//   const handleSelectAll = (schedule) => {
//     const allSelected = issuedTrainees[schedule].every(
//       (trainee) => selectedRows[schedule]?.[trainee.traineeId]
//     );

//     setSelectedRows((prevSelected) => {
//       const updated = { ...prevSelected, [schedule]: {} };
//       issuedTrainees[schedule].forEach((trainee) => {
//         updated[schedule][trainee.traineeId] = !allSelected;
//       });
//       return updated;
//     });
//   };

//   const handleApproveSelected = (schedule) => {
//     const selectedTrainees = issuedTrainees[schedule].filter(
//       (trainee) => selectedRows[schedule]?.[trainee.traineeId]
//     );
//     if (selectedTrainees.length === 0) return;
//     setSelectedTraineesCount(selectedTrainees.length);
//     setModalSchedule(schedule);
//     setShowModal(true);
//   };

//   const confirmApproval = async () => {
//     setShowModal(false);
//     const selectedTrainees = issuedTrainees[modalSchedule].filter(
//       (trainee) => selectedRows[modalSchedule]?.[trainee.traineeId]
//     );
//     if (selectedTrainees.length === 0) return;

//     const token =
//       sessionStorage.getItem("token") || localStorage.getItem("token");
//     if (!token) {
//       setError("You are not logged in. Please log in to approve trainees.");
//       return;
//     }

//     try {
//       await Promise.all(
//         selectedTrainees.map((trainee) =>
//           axios.post(
//             "/api/enrollments/approve-issued-trainee",
//             {
//               enrollmentId: trainee.enrollmentId,
//               requestId: trainee.requestId,
//               traineeId: trainee.traineeId,
//             },
//             {
//               headers: { Authorization: `Bearer ${token}` },
//             }
//           )
//         )
//       );
//       fetchIssuedTrainees(selectedYear);
//     } catch (err) {
//       setError("Error approving trainees.");
//     }
//   };

//   return (
//     <div className="container mt-4">
//       <div className="form-group mb-4">
//         <label htmlFor="year" className="fw-bold">
//           Select Year:
//         </label>
//         <select
//           id="year"
//           className="form-control"
//           value={selectedYear}
//           onChange={handleYearChange}
//         >
//           <option value="">Select Year</option>
//           {years.map((year) => (
//             <option key={year} value={year}>
//               {year}
//             </option>
//           ))}
//         </select>
//       </div>

//       {Object.keys(issuedTrainees).map((schedule) => (
//         <div key={schedule} className="card p-4 mb-4 shadow">
//           <h3 className="card-title pb-2 border-bottom">{schedule}</h3>
//           <div className="mt-4">
//             <table className="table table-bordered">
//               <thead>
//                 <tr>
//                   <th>
//                     <input
//                       type="checkbox"
//                       onChange={() => handleSelectAll(schedule)}
//                       checked={
//                         issuedTrainees[schedule].length > 0 &&
//                         issuedTrainees[schedule].every(
//                           (trainee) =>
//                             selectedRows[schedule]?.[trainee.traineeId]
//                         )
//                       }
//                     />
//                   </th>
//                   <th>No.</th>
//                   <th>Full Name</th>
//                   <th>Phone</th>
//                   <th>Organization</th>
//                   <th>Certificate Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {issuedTrainees[schedule].map((trainee, index) => (
//                   <tr key={trainee.traineeId}>
//                     <td>
//                       <input
//                         type="checkbox"
//                         checked={
//                           selectedRows[schedule]?.[trainee.traineeId] || false
//                         }
//                         onChange={() =>
//                           handleCheckboxChange(schedule, trainee.traineeId)
//                         }
//                       />
//                     </td>
//                     <td>{index + 1}</td>
//                     <td>{trainee.fullName}</td>
//                     <td>{trainee.phone}</td>
//                     <td>{trainee.organization}</td>
//                     <td>{trainee.certificate_status}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//           <button
//             className="btn btn-primary btn-sm mt-3"
//             onClick={() => handleApproveSelected(schedule)}
//             disabled={
//               !issuedTrainees[schedule].some(
//                 (trainee) => selectedRows[schedule]?.[trainee.traineeId]
//               )
//             }
//           >
//             Unapprove
//           </button>
//         </div>
//       ))}

//       <Modal show={showModal} onHide={() => setShowModal(false)}>
//         <Modal.Header closeButton>
//           <Modal.Title>Confirm Approval</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           Are you sure you want to approve {selectedTraineesCount} trainees for{" "}
//           {modalSchedule}?
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={() => setShowModal(false)}>
//             Cancel
//           </Button>
//           <Button variant="primary" onClick={confirmApproval}>
//             Approve
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </div>
//   );
// };

// export default CertificateApprovedList;

import React, { useState, useEffect } from "react";
import axios from "axios";
import { Modal, Button } from "react-bootstrap";

const CertificateApprovedList = () => {
  const [years, setYears] = useState([]);
  const [selectedYear, setSelectedYear] = useState("");
  const [issuedTrainees, setIssuedTrainees] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedRows, setSelectedRows] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [modalSchedule, setModalSchedule] = useState("");
  const [selectedTraineesCount, setSelectedTraineesCount] = useState(0);

  useEffect(() => {
    const fetchYears = async () => {
      try {
        const response = await axios.get("/api/enrollments/years");
        setYears(response.data.years || []);
      } catch (err) {
        setError("Error fetching years.");
      }
    };
    fetchYears();
  }, []);

  const fetchIssuedTrainees = async (year) => {
    setLoading(true);
    setError(null);
    try {
      const token =
        sessionStorage.getItem("token") || localStorage.getItem("token");
      if (!token) {
        setError("You are not logged in. Please log in to view trainees.");
        return;
      }
      const response = await axios.get(
        `/api/enrollments/issued-trainees/${year}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const data = response.data.issuedTrainees;
      const groupedData = data.reduce((acc, trainee) => {
        const schedule = trainee.schedule;
        if (!acc[schedule]) acc[schedule] = [];
        acc[schedule].push(trainee);
        return acc;
      }, {});
      setIssuedTrainees(groupedData);
      setSelectedRows({});
    } catch (err) {
      setError("Error fetching issued trainees.");
    } finally {
      setLoading(false);
    }
  };

  const handleYearChange = (e) => {
    const year = e.target.value;
    setSelectedYear(year);
    if (year) {
      fetchIssuedTrainees(year);
    } else {
      setIssuedTrainees({});
    }
  };

  const handleCheckboxChange = (schedule, traineeId) => {
    setSelectedRows((prevSelected) => {
      const updated = { ...prevSelected };

      if (!updated[schedule]) {
        updated[schedule] = {};
      } else {
        updated[schedule] = { ...prevSelected[schedule] };
      }

      if (updated[schedule][traineeId]) {
        delete updated[schedule][traineeId];
      } else {
        updated[schedule][traineeId] = true;
      }

      return updated;
    });
  };

  const handleSelectAll = (schedule) => {
    const allSelected = issuedTrainees[schedule].every(
      (trainee) => selectedRows[schedule]?.[trainee.traineeId]
    );

    setSelectedRows((prevSelected) => {
      const updated = { ...prevSelected, [schedule]: {} };
      issuedTrainees[schedule].forEach((trainee) => {
        updated[schedule][trainee.traineeId] = !allSelected;
      });
      return updated;
    });
  };

  const handleUnapproveSelected = (schedule) => {
    const selectedTrainees = issuedTrainees[schedule].filter(
      (trainee) => selectedRows[schedule]?.[trainee.traineeId]
    );
    if (selectedTrainees.length === 0) return;
    setSelectedTraineesCount(selectedTrainees.length);
    setModalSchedule(schedule);
    setShowModal(true);
  };

  const confirmUnapproval = async () => {
    setShowModal(false);
    const selectedTrainees = issuedTrainees[modalSchedule].filter(
      (trainee) => selectedRows[modalSchedule]?.[trainee.traineeId]
    );
    if (selectedTrainees.length === 0) return;

    const token =
      sessionStorage.getItem("token") || localStorage.getItem("token");
    if (!token) {
      setError("You are not logged in. Please log in to unapprove trainees.");
      return;
    }

    try {
      await Promise.all(
        selectedTrainees.map((trainee) =>
          axios.post(
            "/api/enrollments/unissued-trainees",
            {
              enrollmentId: trainee.enrollmentId,
              requestId: trainee.requestId,
              traineeId: trainee.traineeId,
            },
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          )
        )
      );
      fetchIssuedTrainees(selectedYear);
    } catch (err) {
      setError("Error unapproving trainees.");
    }
  };

  return (
    <div className="container mt-4">
      <div className="form-group mb-4">
        <label htmlFor="year" className="fw-bold">
          Select Year:
        </label>
        <select
          id="year"
          className="form-control"
          value={selectedYear}
          onChange={handleYearChange}
        >
          <option value="">Select Year</option>
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      {Object.keys(issuedTrainees).map((schedule) => (
        <div key={schedule} className="card p-4 mb-4 shadow">
          <h5 className="card-title pb-2 border-bottom">
            <b>{schedule}</b>
          </h5>
          <div className="mt-4">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>
                    <input
                      type="checkbox"
                      onChange={() => handleSelectAll(schedule)}
                      checked={
                        issuedTrainees[schedule].length > 0 &&
                        issuedTrainees[schedule].every(
                          (trainee) =>
                            selectedRows[schedule]?.[trainee.traineeId]
                        )
                      }
                    />
                  </th>
                  <th>No.</th>
                  <th>Full Name</th>
                  <th>Phone</th>
                  <th>Organization</th>
                  <th>Certificate Status</th>
                </tr>
              </thead>
              <tbody>
                {issuedTrainees[schedule].map((trainee, index) => (
                  <tr key={trainee.traineeId}>
                    <td>
                      <input
                        type="checkbox"
                        checked={
                          selectedRows[schedule]?.[trainee.traineeId] || false
                        }
                        onChange={() =>
                          handleCheckboxChange(schedule, trainee.traineeId)
                        }
                      />
                    </td>
                    <td>{index + 1}</td>
                    <td>{trainee.fullName}</td>
                    <td>{trainee.phone}</td>
                    <td>{trainee.organization}</td>
                    <td>
                      {trainee.certificate_status === "Issued" ? (
                        <>
                          <a
                            href={`http://localhost:5000/api/certificate/pdf/${trainee.traineeId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View Certificate
                          </a>
                        </>
                      ) : (
                        trainee.certificate_status
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            className="btn btn-danger btn-sm mt-3"
            style={{ width: "150px" }}
            onClick={() => handleUnapproveSelected(schedule)}
            disabled={
              !issuedTrainees[schedule].some(
                (trainee) => selectedRows[schedule]?.[trainee.traineeId]
              )
            }
          >
            Unapprove
          </button>
        </div>
      ))}

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Unapproval</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to unapprove {selectedTraineesCount} trainees
          for {modalSchedule}?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmUnapproval}>
            Unapprove
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default CertificateApprovedList;
