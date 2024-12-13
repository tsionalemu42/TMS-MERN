// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import EnrollmentForm from "../components/Enrollment/EnrollmentForm";
// import ScheduleDetail from "../components/Schedule/ScheduleDetail";
// import EnrolledList from "../components/Enrollment/EnrolledTraineeList";

// const EnrollmentPage = () => {
//   const [scheduleId, setScheduleId] = useState(null);
//   const [enrolledTrainees, setEnrolledTrainees] = useState([]);
//   const [eligibleTrainees, setEligibleTrainees] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // Fetch enrolled and eligible trainees for the selected schedule
//   const fetchTrainees = async (id) => {
//     setLoading(true);
//     setError(null);
//     try {
//       const [enrolledResponse, eligibleResponse] = await Promise.all([
//         axios.get(`/api/enrollments/enrolled/${id}`),
//         axios.get(`/api/enrollments/${id}/eligible-trainees`),
//       ]);
//       setEnrolledTrainees(enrolledResponse.data);
//       setEligibleTrainees(eligibleResponse.data);
//     } catch (err) {
//       console.error("Error fetching trainees:", err);
//       setError("Failed to load trainees. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Handle new schedule selection
//   useEffect(() => {
//     if (scheduleId) {
//       fetchTrainees(scheduleId);
//     } else {
//       setEnrolledTrainees([]);
//       setEligibleTrainees([]);
//     }
//   }, [scheduleId]);

//   // Enroll trainee and refresh lists
//   const handleEnroll = async (traineeId) => {
//     try {
//       await axios.post(`/api/enrollments/enroll`, {
//         scheduleId,
//         traineeId,
//       });
//       // Re-fetch both enrolled and eligible trainees
//       fetchTrainees(scheduleId);
//     } catch (err) {
//       console.error("Error enrolling trainee:", err);
//       setError("Failed to enroll trainee. Please try again.");
//     }
//   };

//   // Unenroll trainee and refresh lists
//   const handleUnenroll = async (traineeId) => {
//     try {
//       await axios.post(`/api/enrollments/unenroll`, {
//         scheduleId,
//         traineeId,
//       });
//       // Re-fetch both enrolled and eligible trainees
//       fetchTrainees(scheduleId);
//     } catch (err) {
//       console.error("Error unenrolling trainee:", err);
//       setError("Failed to unenroll trainee. Please try again.");
//     }
//   };

//   return (
//     <div className="content-wrapper">
//       <section className="content">
//         <div className="container-fluid">
//           <div className="row">
//             <div className="col-md-12">
//               <div className="card">
//                 <div className="card-header d-flex justify-content-between align-items-center">
//                   <h4 className="card-title">Assign Trainees</h4>
//                 </div>
//                 <div className="card-body">
//                   <div>
//                     <ScheduleDetail
//                       setScheduleId={(id) => {
//                         setScheduleId(id);
//                       }}
//                     />
//                   </div>
//                   <div>
//                     {scheduleId ? (
//                       <div className="row">
//                         {/* Enrollment Form */}
//                         <div className="col-md-8">
//                           <div className="card shadow-sm">
//                             <div className="card-header">
//                               <h5 className="card-title">Assign Trainees</h5>
//                             </div>
//                             <div className="card-body">
//                               <EnrollmentForm
//                                 scheduleId={scheduleId}
//                                 eligibleTrainees={eligibleTrainees}
//                                 onEnroll={handleEnroll}
//                               />
//                             </div>
//                           </div>
//                         </div>

//                         {/* Enrolled List */}
//                         <div className="col-md-4">
//                           <div className="card shadow-sm">
//                             <div className="card-header">
//                               <h5 className="card-title">Assigned Trainees</h5>
//                             </div>
//                             <div className="card-body">
//                               {loading ? (
//                                 <div className="text-center my-4">
//                                   <div
//                                     className="spinner-border text-primary"
//                                     role="status"
//                                   >
//                                     <span className="visually-hidden">
//                                       Loading...
//                                     </span>
//                                   </div>
//                                 </div>
//                               ) : (
//                                 <EnrolledList
//                                   scheduleId={scheduleId}
//                                   enrolledTrainees={enrolledTrainees}
//                                   onUnenroll={handleUnenroll}
//                                 />
//                               )}
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     ) : (
//                       <div className="alert alert-info text-center">
//                         Please select a schedule to manage enrollments.
//                       </div>
//                     )}
//                   </div>
//                   {error && (
//                     <div className="alert alert-danger mt-3">{error}</div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default EnrollmentPage;

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import EnrollmentForm from "../components/Enrollment/EnrollmentForm";
// import ScheduleDetail from "../components/Schedule/ScheduleDetail";
// import EnrolledList from "../components/Enrollment/EnrolledTraineeList";
// import { Modal, Button } from "react-bootstrap";

// const EnrollmentPage = () => {
//   const [scheduleId, setScheduleId] = useState(null);
//   const [enrolledTrainees, setEnrolledTrainees] = useState([]);
//   const [eligibleTrainees, setEligibleTrainees] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [showModal, setShowModal] = useState(false);

//   // Fetch enrolled and eligible trainees for the selected schedule
//   const fetchTrainees = async (id) => {
//     setLoading(true);
//     setError(null);
//     try {
//       const [enrolledResponse, eligibleResponse] = await Promise.all([
//         axios.get(`/api/enrollments/enrolled/${id}`),
//         axios.get(`/api/enrollments/${id}/eligible-trainees`),
//       ]);
//       setEnrolledTrainees(enrolledResponse.data);
//       setEligibleTrainees(eligibleResponse.data);
//     } catch (err) {
//       console.error("Error fetching trainees:", err);
//       setError("Failed to load trainees. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Handle new schedule selection
//   useEffect(() => {
//     if (scheduleId) {
//       fetchTrainees(scheduleId);
//     } else {
//       setEnrolledTrainees([]);
//       setEligibleTrainees([]);
//     }
//   }, [scheduleId]);

//   // Enroll trainee and refresh lists
//   // const handleEnroll = async (traineeId) => {
//   //   try {
//   //     await axios.post(`/api/enrollments/enroll`, {
//   //       scheduleId,
//   //       traineeId,
//   //     });
//   //     // Re-fetch both enrolled and eligible trainees
//   //     fetchTrainees(scheduleId);
//   //   } catch (err) {
//   //     console.error("Error enrolling trainee:", err);
//   //     setError("Failed to enroll trainee. Please try again.");
//   //   }
//   // };

//   // Unenroll trainee and refresh lists
//   const handleEnroll = async (traineeId) => {
//     try {
//       await axios.post(`/api/enrollments/enroll`, { scheduleId, traineeId });
//       const enrolledTrainee = eligibleTrainees.find((t) => t.id === traineeId);
//       setEnrolledTrainees((prev) => [...prev, enrolledTrainee]);
//       setEligibleTrainees((prev) => prev.filter((t) => t.id !== traineeId));
//     } catch (err) {
//       console.error("Error enrolling trainee:", err);
//       setError("Failed to enroll trainee. Please try again.");
//     }
//   };

//   // const handleUnenroll = async (traineeId) => {
//   //   try {
//   //     await axios.post(`/api/enrollments/unenroll`, {
//   //       scheduleId,
//   //       traineeId,
//   //     });
//   //     // Re-fetch both enrolled and eligible trainees
//   //     fetchTrainees(scheduleId);
//   //   } catch (err) {
//   //     console.error("Error unenrolling trainee:", err);
//   //     setError("Failed to unenroll trainee. Please try again.");
//   //   }
//   // };
//   const handleUnenroll = async (traineeId) => {
//     try {
//       await axios.post(`/api/enrollments/unenroll`, { scheduleId, traineeId });
//       const unenrolledTrainee = enrolledTrainees.find(
//         (t) => t.id === traineeId
//       );
//       setEligibleTrainees((prev) => [...prev, unenrolledTrainee]);
//       setEnrolledTrainees((prev) => prev.filter((t) => t.id !== traineeId));
//     } catch (err) {
//       console.error("Error unenrolling trainee:", err);
//       setError("Failed to unenroll trainee. Please try again.");
//     }
//   };

//   return (
//     <div className="content-wrapper">
//       <section className="content">
//         <div className="container-fluid">
//           <div className="row">
//             <div className="col-md-12">
//               <div className="card">
//                 <div className="card-header d-flex justify-content-between align-items-center">
//                   <h4 className="card-title">Enroll Trainees</h4>
//                 </div>
//                 <div className="card-body">
//                   <ScheduleDetail
//                     setScheduleId={(id) => {
//                       setScheduleId(id);
//                     }}
//                   />

//                   {scheduleId ? (
//                     <div className="mt-4">
//                       <div className="card shadow-sm">
//                         <div className="card-header d-flex justify-content-between align-items-center">
//                           <h5 className="card-title">Assigned Trainees</h5>
//                           <Button
//                             variant="primary"
//                             onClick={() => setShowModal(true)}
//                           >
//                             Enroll Trainees
//                           </Button>
//                         </div>
//                         <div className="card-body">
//                           {loading ? (
//                             <div className="text-center my-4">
//                               <div
//                                 className="spinner-border text-primary"
//                                 role="status"
//                               >
//                                 <span className="visually-hidden">
//                                   Loading...
//                                 </span>
//                               </div>
//                             </div>
//                           ) : (
//                             <EnrolledList
//                               scheduleId={scheduleId}
//                               enrolledTrainees={enrolledTrainees}
//                               onUnenroll={handleUnenroll}
//                             />
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   ) : (
//                     <div className="alert alert-info text-center mt-3">
//                       Please select a schedule to manage enrollments.
//                     </div>
//                   )}

//                   {error && (
//                     <div className="alert alert-danger mt-3">{error}</div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Enrollment Modal */}
//       <Modal show={showModal} onHide={() => setShowModal(false)}>
//         <Modal.Header closeButton>
//           <Modal.Title>Enroll Trainees</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           {/* <EnrollmentForm
//             scheduleId={scheduleId}
//             eligibleTrainees={eligibleTrainees}
//             onEnroll={(traineeId) => {
//               handleEnroll(traineeId);
//               setShowModal(false);
//             }}
//           /> */}
//           <EnrollmentForm
//             scheduleId={scheduleId}
//             eligibleTrainees={eligibleTrainees}
//             onEnroll={(traineeId) => {
//               handleEnroll(traineeId); // Enroll the trainee
//               setShowModal(false); // Close the modal
//               fetchTrainees(scheduleId); // Refresh the enrolled and eligible lists
//             }}
//           />
//         </Modal.Body>
//       </Modal>
//     </div>
//   );
// };

// export default EnrollmentPage;

import React, { useState, useEffect } from "react";
import axios from "axios";
import EnrollmentForm from "../components/Enrollment/EnrollmentForm";
import ScheduleDetail from "../components/Schedule/ScheduleDetail";
import EnrolledList from "../components/Enrollment/EnrolledTraineeList";
import { Modal, Button } from "react-bootstrap";

const EnrollmentPage = () => {
  const [scheduleId, setScheduleId] = useState(null);
  const [enrolledTrainees, setEnrolledTrainees] = useState([]);
  const [eligibleTrainees, setEligibleTrainees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Fetch enrolled and eligible trainees for the selected schedule
  const fetchTrainees = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const [enrolledResponse, eligibleResponse] = await Promise.all([
        axios.get(`/api/enrollments/enrolled/${id}`),
        axios.get(`/api/enrollments/${id}/eligible-trainees`),
      ]);
      setEnrolledTrainees(enrolledResponse.data);
      setEligibleTrainees(eligibleResponse.data);
    } catch (err) {
      console.error("Error fetching trainees:", err);
      setError("Failed to load trainees. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Handle new schedule selection
  useEffect(() => {
    if (scheduleId) {
      fetchTrainees(scheduleId);
    } else {
      setEnrolledTrainees([]);
      setEligibleTrainees([]);
    }
  }, [scheduleId]);

  // Enroll trainee and update lists
  const handleEnroll = async (traineeId) => {
    try {
      await axios.post(`/api/enrollments/enroll`, { scheduleId, traineeId });
      const enrolledTrainee = eligibleTrainees.find((t) => t.id === traineeId);
      setEnrolledTrainees((prev) => [...prev, enrolledTrainee]);
      setEligibleTrainees((prev) => prev.filter((t) => t.id !== traineeId));
    } catch (err) {
      console.error("Error enrolling trainee:", err);
      setError("Failed to enroll trainee. Please try again.");
    }
  };

  // Unenroll trainee and update lists
  const handleUnenroll = async (traineeId) => {
    try {
      await axios.post(`/api/enrollments/unenroll`, { scheduleId, traineeId });
      const unenrolledTrainee = enrolledTrainees.find(
        (t) => t.id === traineeId
      );
      setEligibleTrainees((prev) => [...prev, unenrolledTrainee]);
      setEnrolledTrainees((prev) => prev.filter((t) => t.id !== traineeId));
    } catch (err) {
      console.error("Error unenrolling trainee:", err);
      setError("Failed to unenroll trainee. Please try again.");
    }
  };

  return (
    <div className="content-wrapper">
      <section className="content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-12">
              <div className="card">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <h4 className="card-title">Enroll Trainees</h4>
                </div>
                <div className="card-body">
                  <ScheduleDetail
                    setScheduleId={(id) => {
                      setScheduleId(id);
                    }}
                  />

                  {scheduleId ? (
                    <div className="mt-4">
                      <div className="card shadow-sm">
                        <div className="card-header d-flex justify-content-between align-items-center">
                          <h5 className="card-title">Assigned Trainees</h5>
                          <Button
                            variant="primary"
                            onClick={() => setShowModal(true)}
                          >
                            Enroll Trainees
                          </Button>
                        </div>
                        <div className="card-body">
                          {loading ? (
                            <div className="text-center my-4">
                              <div
                                className="spinner-border text-primary"
                                role="status"
                              >
                                <span className="visually-hidden">
                                  Loading...
                                </span>
                              </div>
                            </div>
                          ) : (
                            <EnrolledList
                              scheduleId={scheduleId}
                              enrolledTrainees={enrolledTrainees}
                              onUnenroll={handleUnenroll}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="alert alert-info text-center mt-3">
                      Please select a schedule to manage enrollments.
                    </div>
                  )}

                  {error && (
                    <div className="alert alert-danger mt-3">{error}</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enrollment Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Enroll Trainees</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <EnrollmentForm
            scheduleId={scheduleId}
            eligibleTrainees={eligibleTrainees}
            onEnroll={(traineeId) => {
              handleEnroll(traineeId); // Enroll the trainee
              setShowModal(false); // Close the modal
              fetchTrainees(scheduleId); // Refresh the enrolled and eligible lists
            }}
          />
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default EnrollmentPage;
