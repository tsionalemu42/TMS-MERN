// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { Tabs, Tab, Spinner, Alert } from "react-bootstrap";
// import EnrollmentForm from "../components/Enrollment/EnrollmentForm";
// import ScheduleDetail from "../components/Schedule/ScheduleDetail";
// import EnrolledList from "../components/Enrollment/EnrolledTraineeList";

// const EnrollmentPage = () => {
//   const [scheduleId, setScheduleId] = useState(null);
//   const [enrolledTrainees, setEnrolledTrainees] = useState([]);
//   const [eligibleTrainees, setEligibleTrainees] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // Fetch enrolled and eligible trainees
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
//       console.error("Failed to load trainees:", err);
//       setError("Failed to load trainees. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch trainees when scheduleId changes
//   useEffect(() => {
//     if (scheduleId) {
//       fetchTrainees(scheduleId);
//     } else {
//       setEnrolledTrainees([]);
//       setEligibleTrainees([]);
//     }
//   }, [scheduleId]);

//   // Handle successful enrollment
//   const handleEnrollSuccess = () => {
//     fetchTrainees(scheduleId);
//   };

//   // Handle successful unenrollment
//   const handleUnenrollSuccess = () => {
//     fetchTrainees(scheduleId);
//   };

//   return (
//     <div className="content-wrapper">
//       <section className="content">
//         <div className="container-fluid">
//           <h3 className="text-center my-4">Trainee Enrollment Management</h3>

//           <div className="card shadow-sm">
//             <div className="card-header">
//               <ScheduleDetail setScheduleId={setScheduleId} />
//             </div>
//             <div className="card-body">
//               {scheduleId ? (
//                 <Tabs defaultActiveKey="enrolled" className="mb-3">
//                   <Tab eventKey="enrolled" title="Enrolled Trainees">
//                     {loading ? (
//                       <div className="text-center my-4">
//                         <Spinner animation="border" variant="primary" />
//                       </div>
//                     ) : (
//                       <EnrolledList
//                         scheduleId={scheduleId}
//                         enrolledTrainees={enrolledTrainees}
//                         onUnenrollSuccess={handleUnenrollSuccess}
//                       />
//                     )}
//                   </Tab>

//                   <Tab eventKey="eligible" title="Eligible Trainees">
//                     {loading ? (
//                       <div className="text-center my-4">
//                         <Spinner animation="border" variant="primary" />
//                       </div>
//                     ) : eligibleTrainees.length > 0 ? (
//                       <EnrollmentForm
//                         scheduleId={scheduleId}
//                         eligibleTrainees={eligibleTrainees}
//                         onEnrollSuccess={handleEnrollSuccess}
//                       />
//                     ) : (
//                       <Alert variant="info" className="text-center">
//                         No eligible trainees available for this schedule.
//                       </Alert>
//                     )}
//                   </Tab>
//                 </Tabs>
//               ) : (
//                 <Alert variant="info" className="text-center">
//                   Please select a schedule to view enrollment details.
//                 </Alert>
//               )}

//               {error && (
//                 <Alert variant="danger" className="mt-3">
//                   {error}
//                 </Alert>
//               )}
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default EnrollmentPage;

// import React, { useState, useEffect, useCallback } from "react";
// import axios from "axios";
// import { Tabs, Tab, Spinner, Alert } from "react-bootstrap";
// import EnrollmentForm from "../components/Enrollment/EnrollmentForm";
// import ScheduleDetail from "../components/Schedule/ScheduleDetail";
// import EnrolledList from "../components/Enrollment/EnrolledTraineeList";

// const EnrollmentPage = () => {
//   const [scheduleId, setScheduleId] = useState(null);
//   const [enrolledTrainees, setEnrolledTrainees] = useState([]);
//   const [eligibleTrainees, setEligibleTrainees] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // Fetch enrolled and eligible trainees for a specific schedule
//   const fetchTrainees = useCallback(async () => {
//     if (!scheduleId) return;

//     setLoading(true);
//     setError(null);

//     try {
//       const [enrolledResponse, eligibleResponse] = await Promise.all([
//         axios.get(`/api/enrollments/enrolled/${scheduleId}`),
//         axios.get(`/api/enrollments/${scheduleId}/eligible-trainees`),
//       ]);
//       setEnrolledTrainees(enrolledResponse.data);
//       setEligibleTrainees(eligibleResponse.data);
//     } catch (err) {
//       console.error("Failed to load trainees:", err);
//       setError("Failed to load trainees. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   }, [scheduleId]);

//   useEffect(() => {
//     fetchTrainees();
//   }, [fetchTrainees]);

//   // Trigger a refresh of trainees after enrolling
//   const handleEnrollSuccess = () => {
//     fetchTrainees(); // Re-fetch the trainees after successful enrollment
//   };

//   return (
//     <div className="content-wrapper">
//       <section className="content">
//         <div className="container-fluid">
//           <h5 className="text-left my-1">Trainee Enrollment Management</h5>

//           <div className="card shadow-sm">
//             <div className="card-header">
//               <ScheduleDetail setScheduleId={setScheduleId} />
//             </div>
//             <div className="card-body">
//               {scheduleId ? (
//                 <Tabs defaultActiveKey="enrolled" className="mb-3">
//                   <Tab eventKey="enrolled" title="Enrolled Trainees">
//                     {loading ? (
//                       <div className="text-center my-4">
//                         <Spinner animation="border" variant="primary" />
//                       </div>
//                     ) : (
//                       <EnrolledList
//                         scheduleId={scheduleId}
//                         enrolledTrainees={enrolledTrainees}
//                         onUnenrollSuccess={handleEnrollSuccess} // Pass handleEnrollSuccess to refresh after unenroll
//                       />
//                     )}
//                   </Tab>

//                   <Tab eventKey="eligible" title="Eligible Trainees">
//                     {loading ? (
//                       <div className="text-center my-4">
//                         <Spinner animation="border" variant="primary" />
//                       </div>
//                     ) : eligibleTrainees.length > 0 ? (
//                       <EnrollmentForm
//                         scheduleId={scheduleId}
//                         eligibleTrainees={eligibleTrainees}
//                         onEnrollSuccess={handleEnrollSuccess} // Trigger refresh after enrollment
//                       />
//                     ) : (
//                       <Alert variant="info" className="text-center">
//                         No eligible trainees available for this schedule.
//                       </Alert>
//                     )}
//                   </Tab>
//                 </Tabs>
//               ) : (
//                 <Alert variant="info" className="text-center">
//                   Please select a schedule to view enrollment details.
//                 </Alert>
//               )}

//               {error && (
//                 <Alert variant="danger" className="mt-3">
//                   {error}
//                 </Alert>
//               )}
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default EnrollmentPage;
import React, { useState, useEffect, useCallback, useMemo } from "react";
import axios from "axios";
import { Tabs, Tab, Spinner, Alert } from "react-bootstrap";
import EnrollmentForm from "../components/Enrollment/EnrollmentForm";
import ScheduleDetail from "../components/Schedule/ScheduleDetail";
import EnrolledList from "../components/Enrollment/EnrolledTraineeList";

const EnrollmentPage = () => {
  const [scheduleId, setScheduleId] = useState(null);
  const [enrolledTrainees, setEnrolledTrainees] = useState([]);
  const [eligibleTrainees, setEligibleTrainees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTrainees = useCallback(async () => {
    if (!scheduleId) return;

    setLoading(true);
    setError(null);

    try {
      const [enrolledResponse, eligibleResponse] = await Promise.all([
        axios.get(`/api/enrollments/enrolled/${scheduleId}`),
        axios.get(`/api/enrollments/${scheduleId}/eligible-trainees`),
      ]);
      setEnrolledTrainees(enrolledResponse.data);
      setEligibleTrainees(eligibleResponse.data);
    } catch (err) {
      console.error("Failed to load trainees:", err);
      setError(err.response?.data?.message || "Failed to load trainees. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [scheduleId]);

  useEffect(() => {
    setEnrolledTrainees([]);
    setEligibleTrainees([]);
    fetchTrainees();
  }, [scheduleId, fetchTrainees]);

  const refreshTraineeData = useCallback(() => {
    fetchTrainees();
  }, [fetchTrainees]);

  const memoizedEnrolledTrainees = useMemo(() => enrolledTrainees, [enrolledTrainees]);
  const memoizedEligibleTrainees = useMemo(() => eligibleTrainees, [eligibleTrainees]);

  return (
    <div className="content-wrapper">
      <section className="content">
        <div className="container-fluid">
          <h5 className="text-left my-1">Trainee Enrollment Management</h5>

          <div className="card shadow-sm">
            <div className="card-header">
              <ScheduleDetail setScheduleId={setScheduleId} />
            </div>
            <div className="card-body">
              {scheduleId ? (
                <Tabs defaultActiveKey="enrolled" className="mb-3">
                  <Tab eventKey="enrolled" title="Enrolled Trainees">
                    {loading ? (
                      <div className="text-center my-4">
                        <Spinner animation="border" variant="primary" />
                      </div>
                    ) : memoizedEnrolledTrainees.length > 0 ? (
                      <EnrolledList
                        scheduleId={scheduleId}
                        onUnenrollSuccess={refreshTraineeData}
                        refreshData={refreshTraineeData} // Pass this prop
                      />
                    ) : (
                      <Alert variant="info" className="text-center">
                        No trainees have been enrolled for this schedule.
                      </Alert>
                    )}
                  </Tab>

                  <Tab eventKey="eligible" title="Eligible Trainees">
                    {loading ? (
                      <div className="text-center my-4">
                        <Spinner animation="border" variant="primary" />
                      </div>
                    ) : memoizedEligibleTrainees.length > 0 ? (
                      <EnrollmentForm
                        scheduleId={scheduleId}
                        eligibleTrainees={memoizedEligibleTrainees}
                        onEnrollSuccess={refreshTraineeData}
                      />
                    ) : (
                      <Alert variant="info" className="text-center">
                        No eligible trainees available for this schedule.
                      </Alert>
                    )}
                  </Tab>
                </Tabs>
              ) : (
                <Alert variant="info" className="text-center">
                  Please select a schedule to view enrollment details.
                </Alert>
              )}

              {error && (
                <Alert variant="danger" className="mt-3">
                  {error}
                </Alert>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EnrollmentPage;
