import React, { useState, useEffect, useCallback, useMemo } from "react";
import axios from "axios";
import { Tabs, Tab, Spinner, Alert } from "react-bootstrap";
//import AttendanceSheet from "../components/Formats/AttendanceSheet"; // Updated to AttendanceSheet
import ScheduleDetail from "../components/Schedule/ScheduleDetail";
import { FaCertificate } from "react-icons/fa"; // Keeping this for potential use
import AttendanceSheet from "../components/Formats/AttendanceSheet";
// const FormatPage = () => {
//   const [scheduleId, setScheduleId] = useState(null);
//   const [enrolledTrainees, setEnrolledTrainees] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const fetchTrainees = useCallback(async () => {
//     if (!scheduleId) return;

//     setLoading(true);
//     setError(null);

//     try {
//       const enrolledResponse = await axios.get(
//         `/api/enrollments/enrolled/${scheduleId}`
//       );
//       setEnrolledTrainees(enrolledResponse.data);
//     } catch (err) {
//       console.error("Failed to load trainees:", err);
//       setError(
//         err.response?.data?.message ||
//           "Failed to load trainees. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, [scheduleId]);

//   useEffect(() => {
//     setEnrolledTrainees([]);
//     fetchTrainees();
//   }, [scheduleId, fetchTrainees]);

//   const refreshTraineeData = useCallback(() => {
//     fetchTrainees();
//   }, [fetchTrainees]);

//   const memoizedEnrolledTrainees = useMemo(
//     () => enrolledTrainees,
//     [enrolledTrainees]
//   );

//   return (
//     <div className="content-wrapper">
//       <section className="content">
//         <div className="container-fluid">
//           <h5 className="text-left my-1">Formats</h5>

//           <div className="card shadow-sm">
//             <div className="card-header">
//               <ScheduleDetail setScheduleId={setScheduleId} />
//             </div>
//             <div className="card-body">
//               {scheduleId ? (
//                 <Tabs defaultActiveKey="attendance" className="mb-3">
//                   {/* Attendance Sheet Tab */}
//                   <Tab eventKey="attendance" title="Attendance Sheet">
//                     {loading ? (
//                       <div className="text-center my-4">
//                         <Spinner animation="border" variant="primary" />
//                       </div>
//                     ) : memoizedEnrolledTrainees.length > 0 ? (
//                       <AttendanceSheet scheduleId={scheduleId} />
//                     ) : (
//                       <Alert variant="info" className="text-center">
//                         No trainees have been enrolled for this schedule.
//                       </Alert>
//                     )}
//                   </Tab>
//                 </Tabs>
//               ) : (
//                 <Alert variant="info" className="text-center">
//                   Please select a schedule to view formats .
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
const FormatPage = () => {
  const [scheduleId, setScheduleId] = useState(null);
  const [selectedSchedule, setSelectedSchedule] = useState(null); // Add selectedSchedule state
  const [enrolledTrainees, setEnrolledTrainees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTrainees = useCallback(async () => {
    if (!scheduleId) return;

    setLoading(true);
    setError(null);

    try {
      const enrolledResponse = await axios.get(
        `/api/enrollments/enrolled/${scheduleId}`
      );
      setEnrolledTrainees(enrolledResponse.data);
    } catch (err) {
      console.error("Failed to load trainees:", err);
      setError(
        err.response?.data?.message ||
          "Failed to load trainees. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, [scheduleId]);

  useEffect(() => {
    setEnrolledTrainees([]);
    fetchTrainees();
  }, [scheduleId, fetchTrainees]);

  return (
    <div className="content-wrapper">
      <section className="content">
        <div className="container-fluid">
          <h5 className="text-left my-1">Formats</h5>

          <div className="card shadow-sm">
            <div className="card-header">
              <ScheduleDetail
                setScheduleId={setScheduleId}
                setSelectedSchedule={setSelectedSchedule} // Pass the setter for selectedSchedule
              />
            </div>
            <div className="card-body">
              {scheduleId ? (
                <Tabs defaultActiveKey="attendance" className="mb-3">
                  <Tab eventKey="attendance" title="Attendance Sheet">
                    {loading ? (
                      <div className="text-center my-4">
                        <Spinner animation="border" variant="primary" />
                      </div>
                    ) : enrolledTrainees.length > 0 ? (
                      <AttendanceSheet
                        scheduleId={scheduleId}
                        scheduleDetails={selectedSchedule} // Pass selectedSchedule as props
                      />
                    ) : (
                      <Alert variant="info" className="text-center">
                        No trainees have been enrolled for this schedule.
                      </Alert>
                    )}
                  </Tab>
                </Tabs>
              ) : (
                <Alert variant="info" className="text-center">
                  Please select a schedule to view formats.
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

export default FormatPage;
