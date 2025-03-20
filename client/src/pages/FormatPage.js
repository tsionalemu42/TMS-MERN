// import React, { useState, useEffect, useCallback } from "react";
// import axios from "axios";
// import { Tabs, Tab, Spinner, Alert } from "react-bootstrap";
// import ScheduleDetail from "../components/Schedule/ScheduleDetail";
// import AttendanceSheet from "../components/Formats/AttendanceSheet";
// import EnrolledTrainee from "../components/Formats/EnrolledTrainee";

// const FormatPage = () => {
//   const [scheduleId, setScheduleId] = useState(null);
//   const [scheduleEndDate, setScheduleEndDate] = useState(null);
//   const [scheduleStartDate, setScheduleStartDate] = useState(null);
//   const [selectedSchedule, setSelectedSchedule] = useState(null);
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

//   const handleScheduleSelect = (schedule) => {
//     setScheduleId(schedule._id);
//     setScheduleEndDate(schedule.end_date_gc);
//     setScheduleStartDate(schedule.start_date_gc);
//     setSelectedSchedule(schedule); // Store the full schedule details
//   };

//   return (
//     <div className="content-wrapper">
//       <section className="content">
//         <div className="container-fluid">
//           <h5 className="text-left my-1">Formats</h5>
//           <div className="card shadow-sm">
//             <div className="card-header">
//               <ScheduleDetail onScheduleSelect={handleScheduleSelect} />
//             </div>
//             <div className="card-body">
//               {scheduleId ? (
//                 <Tabs defaultActiveKey="attendance" className="mb-3">
//                   <Tab eventKey="attendance" title="Attendance Sheet">
//                     {loading ? (
//                       <div className="text-center my-4">
//                         <Spinner animation="border" variant="primary" />
//                       </div>
//                     ) : enrolledTrainees.length > 0 ? (
//                       <AttendanceSheet
//                         scheduleId={scheduleId}
//                         scheduleDetails={{
//                           title: selectedSchedule?.schedule_name,
//                           startDate: scheduleStartDate,
//                           endDate: scheduleEndDate,
//                           roleName: selectedSchedule?.role_id?.role_name.en,
//                           room: selectedSchedule?.room_id, // This will be used in your backend aggregation
//                           trainerName:
//                             selectedSchedule?.trainer_id &&
//                             Array.isArray(selectedSchedule.trainer_id)
//                               ? selectedSchedule.trainer_id
//                                   .map(
//                                     (trainer) =>
//                                       `${trainer.first_name.en} ${trainer.middle_name.en} ${trainer.last_name.en}`
//                                   )
//                                   .join(", ")
//                               : "",
//                         }}
//                         onScheduleSelect={handleScheduleSelect}
//                       />
//                     ) : (
//                       <Alert variant="info" className="text-center">
//                         No trainees have been enrolled for this schedule.
//                       </Alert>
//                     )}
//                   </Tab>
//                   <Tab eventKey="enrolled" title="Enrolled Trainee">
//                     {loading ? (
//                       <div className="text-center my-4">
//                         <Spinner animation="border" variant="primary" />
//                       </div>
//                     ) : enrolledTrainees.length > 0 ? (
//                       <ul className="list-group">
//                         {enrolledTrainees.map((trainee) => (
//                           <li key={trainee._id} className="list-group-item">
//                             {trainee.first_name} {trainee.last_name} -{" "}
//                             {trainee.phone}
//                           </li>
//                         ))}
//                       </ul>
//                     ) : (
//                       <Alert variant="info" className="text-center">
//                         No trainees have been enrolled for this schedule.
//                       </Alert>
//                     )}
//                   </Tab>
//                 </Tabs>
//               ) : (
//                 <Alert variant="info" className="text-center">
//                   Please select a schedule to view formats.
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

// export default FormatPage;

import React, { useState } from "react";
import { Tabs, Tab, Alert } from "react-bootstrap";
import ScheduleDetail from "../components/Schedule/ScheduleDetail";
import AttendanceSheet from "../components/Formats/AttendanceSheet";
import EnrolledTrainee from "../components/Formats/EnrolledTrainee";

const FormatPage = () => {
  const [scheduleId, setScheduleId] = useState(null);
  const [scheduleEndDate, setScheduleEndDate] = useState(null);
  const [scheduleStartDate, setScheduleStartDate] = useState(null);
  const [selectedSchedule, setSelectedSchedule] = useState(null);

  // Callback to receive a selected schedule from the ScheduleDetail component.
  const handleScheduleSelect = (schedule) => {
    console.log("Schedule selected:", schedule);
    setScheduleId(schedule._id);
    setScheduleEndDate(schedule.end_date_gc);
    setScheduleStartDate(schedule.start_date_gc);
    setSelectedSchedule(schedule);
  };

  return (
    <div className="content-wrapper">
      <section className="content">
        <div className="container-fluid">
          <h5 className="text-left my-1">Formats</h5>
          <div className="card shadow-sm">
            <div className="card-header">
              <ScheduleDetail onScheduleSelect={handleScheduleSelect} />
            </div>
            <div className="card-body">
              {scheduleId ? (
                <Tabs defaultActiveKey="attendance" className="mb-3">
                  <Tab eventKey="attendance" title="Attendance Sheet">
                    <AttendanceSheet
                      scheduleId={scheduleId}
                      scheduleDetails={{
                        title: selectedSchedule?.schedule_name,
                        startDate: scheduleStartDate,
                        endDate: scheduleEndDate,
                        roleName: selectedSchedule?.role_id?.role_name.en,
                        room: selectedSchedule?.room_id, // Used in backend aggregation
                        trainerName:
                          selectedSchedule?.trainer_id &&
                          Array.isArray(selectedSchedule.trainer_id)
                            ? selectedSchedule.trainer_id
                                .map(
                                  (trainer) =>
                                    `${trainer.first_name.en} ${trainer.middle_name.en} ${trainer.last_name.en}`
                                )
                                .join(", ")
                            : "",
                      }}
                    />
                  </Tab>
                  <Tab eventKey="enrolled" title="Enrolled Trainee">
                    <EnrolledTrainee
                      schedule_id={scheduleId}
                      scheduleDetails={{
                        title: selectedSchedule?.schedule_name,
                        startDate: scheduleStartDate,
                        endDate: scheduleEndDate,
                        roleName: selectedSchedule?.role_id?.role_name.en,
                        room: selectedSchedule?.room_id, // Used in backend aggregation
                        trainerName:
                          selectedSchedule?.trainer_id &&
                          Array.isArray(selectedSchedule.trainer_id)
                            ? selectedSchedule.trainer_id
                                .map(
                                  (trainer) =>
                                    `${trainer.first_name.en} ${trainer.middle_name.en} ${trainer.last_name.en}`
                                )
                                .join(", ")
                            : "",
                      }}
                    />
                  </Tab>
                </Tabs>
              ) : (
                <Alert variant="info" className="text-center">
                  Please select a schedule to view formats.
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
