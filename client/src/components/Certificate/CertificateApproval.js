// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { Modal, Button } from "react-bootstrap";

// const CertificateApproval = () => {
//   const [years, setYears] = useState([]);
//   const [selectedYear, setSelectedYear] = useState("");
//   const [completedTrainees, setCompletedTrainees] = useState({});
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

//   const fetchCompletedTrainees = async (year) => {
//     setLoading(true);
//     setError(null);
//     try {
//       const response = await axios.get(
//         `/api/enrollments/allcompleted-trainee/${year}`
//       );
//       const data = response.data.completedTrainees;
//       const groupedData = data.reduce((acc, trainee) => {
//         const schedule = trainee.schedule;
//         if (!acc[schedule]) acc[schedule] = [];
//         acc[schedule].push(trainee);
//         return acc;
//       }, {});
//       setCompletedTrainees(groupedData);
//       setSelectedRows({});
//     } catch (err) {
//       setError("Error fetching completed trainees.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleYearChange = (e) => {
//     const year = e.target.value;
//     setSelectedYear(year);
//     if (year) {
//       fetchCompletedTrainees(year);
//     } else {
//       setCompletedTrainees({});
//     }
//   };

//   const handleCheckboxChange = (traineeId) => {
//     setSelectedRows((prevSelected) => {
//       const updated = { ...prevSelected };
//       if (updated[traineeId]) {
//         delete updated[traineeId];
//       } else {
//         updated[traineeId] = true;
//       }
//       return updated;
//     });
//   };

//   const handleApproveSelected = (schedule) => {
//     const selectedTrainees = completedTrainees[schedule].filter(
//       (trainee) => selectedRows[trainee.traineeId]
//     );
//     if (selectedTrainees.length === 0) return;
//     setSelectedTraineesCount(selectedTrainees.length);
//     setModalSchedule(schedule);
//     setShowModal(true);
//   };

//   const confirmApproval = async () => {
//     setShowModal(false);
//     const selectedTrainees = completedTrainees[modalSchedule].filter(
//       (trainee) => selectedRows[trainee.traineeId]
//     );
//     if (selectedTrainees.length === 0) return;

//     const token =
//       sessionStorage.getItem("token") || localStorage.getItem("token");
//     if (!token) {
//       setError("You are not logged in. Please log in to approve trainees.");
//       return;
//     }

//     try {
//       const approvalPromises = selectedTrainees.map((trainee) => {
//         const payload = {
//           enrollmentId: trainee.enrollmentId,
//           requestId: trainee.requestId,
//           traineeId: trainee.traineeId,
//         };
//         return axios.post("/api/enrollments/issued-trainees", payload, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//       });
//       await Promise.all(approvalPromises);
//       fetchCompletedTrainees(selectedYear);
//     } catch (err) {
//       setError("Error approving trainees.");
//     }
//   };

//   return (
//     <div className="container">
//       <div className="form-group">
//         <label htmlFor="year">Select Year:</label>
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

//       {loading && <div>Loading...</div>}
//       {error && <div className="alert alert-danger">{error}</div>}

//       {Object.keys(completedTrainees).map((schedule) => (
//         <div key={schedule} className="mb-4">
//           <h3>{schedule}</h3>
//           <table className="table table-bordered">
//             <thead>
//               <tr>
//                 <th>Select</th>
//                 <th>No.</th>
//                 <th>Full Name</th>
//                 <th>Phone</th>
//                 <th>Organization</th>
//                 <th>Certificate Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {completedTrainees[schedule].map((trainee, index) => (
//                 <tr key={trainee.traineeId}>
//                   <td>
//                     <input
//                       type="checkbox"
//                       checked={selectedRows[trainee.traineeId] || false}
//                       onChange={() => handleCheckboxChange(trainee.traineeId)}
//                     />
//                   </td>
//                   <td>{index + 1}</td>
//                   <td>{trainee.fullName}</td>
//                   <td>{trainee.phone}</td>
//                   <td>{trainee.organization}</td>
//                   <td>{trainee.certificate_status}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//           <button
//             className="btn btn-primary"
//             onClick={() => handleApproveSelected(schedule)}
//           >
//             Approve Selected
//           </button>
//         </div>
//       ))}

//       <Modal show={showModal} onHide={() => setShowModal(false)}>
//         <Modal.Header closeButton>
//           <Modal.Title>Confirm Approval</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           Are you sure you want to approve {selectedTraineesCount} trainee(s)?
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

// export default CertificateApproval;

import React, { useState, useEffect } from "react";
import axios from "axios";
import { Modal, Button } from "react-bootstrap";

const CertificateApproval = () => {
  const [years, setYears] = useState([]);
  const [selectedYear, setSelectedYear] = useState("");
  const [completedTrainees, setCompletedTrainees] = useState({});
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

  const fetchCompletedTrainees = async (year) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(
        `/api/enrollments/allcompleted-trainee/${year}`
      );
      const data = response.data.completedTrainees;
      const groupedData = data.reduce((acc, trainee) => {
        const schedule = trainee.schedule;
        if (!acc[schedule]) acc[schedule] = [];
        acc[schedule].push(trainee);
        return acc;
      }, {});
      setCompletedTrainees(groupedData);
      setSelectedRows({});
    } catch (err) {
      setError("Error fetching completed trainees.");
    } finally {
      setLoading(false);
    }
  };

  const handleYearChange = (e) => {
    const year = e.target.value;
    setSelectedYear(year);
    if (year) {
      fetchCompletedTrainees(year);
    } else {
      setCompletedTrainees({});
    }
  };

  const handleCheckboxChange = (schedule, traineeId) => {
    setSelectedRows((prevSelected) => {
      const updated = { ...prevSelected };

      // Ensure schedule exists in selectedRows
      if (!updated[schedule]) {
        updated[schedule] = {};
      } else {
        updated[schedule] = { ...prevSelected[schedule] }; // Create a shallow copy
      }

      // Toggle trainee selection
      if (updated[schedule][traineeId]) {
        delete updated[schedule][traineeId]; // Unselect trainee
      } else {
        updated[schedule][traineeId] = true; // Select trainee
      }

      return updated;
    });
  };

  const handleSelectAll = (schedule) => {
    const allSelected = completedTrainees[schedule].every(
      (trainee) => selectedRows[schedule]?.[trainee.traineeId]
    );

    setSelectedRows((prevSelected) => {
      const updated = { ...prevSelected, [schedule]: {} };
      completedTrainees[schedule].forEach((trainee) => {
        updated[schedule][trainee.traineeId] = !allSelected;
      });
      return updated;
    });
  };

  const handleApproveSelected = (schedule) => {
    const selectedTrainees = completedTrainees[schedule].filter(
      (trainee) => selectedRows[schedule]?.[trainee.traineeId]
    );
    if (selectedTrainees.length === 0) return;
    setSelectedTraineesCount(selectedTrainees.length);
    setModalSchedule(schedule);
    setShowModal(true);
  };

  const confirmApproval = async () => {
    setShowModal(false);
    const selectedTrainees = completedTrainees[modalSchedule].filter(
      (trainee) => selectedRows[modalSchedule]?.[trainee.traineeId]
    );
    if (selectedTrainees.length === 0) return;

    const token =
      sessionStorage.getItem("token") || localStorage.getItem("token");
    if (!token) {
      setError("You are not logged in. Please log in to approve trainees.");
      return;
    }

    try {
      await Promise.all(
        selectedTrainees.map((trainee) =>
          axios.post(
            "/api/enrollments/issued-trainees",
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
      fetchCompletedTrainees(selectedYear);
    } catch (err) {
      setError("Error approving trainees.");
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

      {Object.keys(completedTrainees).map((schedule) => (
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
                        completedTrainees[schedule].length > 0 &&
                        completedTrainees[schedule].every(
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
                {completedTrainees[schedule].map((trainee, index) => (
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
                    <td>{trainee.certificate_status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            className="btn btn-primary btn-sm mt-3"
            onClick={() => handleApproveSelected(schedule)}
            disabled={
              !completedTrainees[schedule].some(
                (trainee) => selectedRows[schedule]?.[trainee.traineeId]
              )
            }
          >
            Approve Selected
          </button>
        </div>
      ))}

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Approval</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to approve {selectedTraineesCount} trainees for{" "}
          {modalSchedule}?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={confirmApproval}>
            Approve
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default CertificateApproval;
