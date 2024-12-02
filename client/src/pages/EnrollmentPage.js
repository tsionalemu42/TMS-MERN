// import React, { useState } from "react";
// import EnrollmentForm from "../components/Enrollment/EnrollmentForm";
// import ScheduleDetail from "../components/Schedule/ScheduleDetail";
// import UnEnrolledList from "../components/Enrollment/UnEnrolledList";

// const EnrollmentPage = () => {
//   const [scheduleId, setScheduleId] = useState(null); // Selected schedule ID
//   const [enrolledTrainees, setEnrolledTrainees] = useState([]); // List of enrolled trainees
//   const [unenrolledTrainees, setUnenrolledTrainees] = useState([]); // List of unenrolled trainees

//   const handleEnroll = (trainee) => {
//     // Move trainee from unenrolled to enrolled
//     setUnenrolledTrainees((prev) =>
//       prev.filter((t) => t.trainee_id !== trainee.trainee_id)
//     );
//     setEnrolledTrainees((prev) => [...prev, trainee]);
//   };

//   const handleUnenroll = (trainee) => {
//     // Move trainee from enrolled to unenrolled
//     setEnrolledTrainees((prev) =>
//       prev.filter((t) => t.trainee_id !== trainee.trainee_id)
//     );
//     setUnenrolledTrainees((prev) => [...prev, trainee]);
//   };

//   const refreshData = () => {
//     // This function can be used to refresh the data if needed
//     setEnrolledTrainees([...enrolledTrainees]); // Force re-render by updating state
//     setUnenrolledTrainees([...unenrolledTrainees]); // Force re-render by updating state
//   };

//   return (
//     <div>
//       <h1>Enrollment Page</h1>
//       {/* Schedule Selector */}
//       <ScheduleDetail
//         setScheduleId={(id) => {
//           setScheduleId(id);
//           // Reset trainee lists when a new schedule is selected
//           setEnrolledTrainees([]);
//           setUnenrolledTrainees([]);
//         }}
//       />

//       {/* Enrollment Form */}
//       {scheduleId && (
//         <EnrollmentForm
//           scheduleId={scheduleId}
//           unenrolledTrainees={unenrolledTrainees} // Pass unenrolled trainees
//           onEnroll={handleEnroll} // Callback to handle enroll
//         />
//       )}

//       {/* Enrolled Trainee List */}
//       {scheduleId && (
//         <UnEnrolledList
//           scheduleId={scheduleId}
//           enrolledTrainees={enrolledTrainees} // Pass enrolled trainees
//           onUnenroll={handleUnenroll} // Callback to handle unenroll
//           refreshData={refreshData} // Pass refreshData function to trigger re-render
//         />
//       )}
//     </div>
//   );
// };

// export default EnrollmentPage;


import EnrollmentForm from "../components/Enrollment/EnrollmentForm";
import ScheduleDetail from "../components/Schedule/ScheduleDetail";
import UnEnrolledList from "../components/Enrollment/UnEnrolledList";
import React, { useState, useEffect } from "react";
import axios from "axios"; // Add this line if axios is used
import { FaEdit, FaTrash } from "react-icons/fa"; // Add this line if you use the icons


// const EnrollmentPage = () => {
//   const [scheduleId, setScheduleId] = useState(null); // Selected schedule ID
//   const [enrolledTrainees, setEnrolledTrainees] = useState([]); // List of enrolled trainees
//   const [unenrolledTrainees, setUnenrolledTrainees] = useState([]); // List of unenrolled trainees

//   const handleEnroll = (trainee) => {
//     // Move trainee from unenrolled to enrolled
//     setUnenrolledTrainees((prev) =>
//       prev.filter((t) => t.trainee_id !== trainee.trainee_id)
//     );
//     setEnrolledTrainees((prev) => [...prev, trainee]);
//   };

//   const handleUnenroll = (trainee) => {
//     // Move trainee from enrolled to unenrolled
//     setEnrolledTrainees((prev) =>
//       prev.filter((t) => t.trainee_id !== trainee.trainee_id)
//     );
//     setUnenrolledTrainees((prev) => [...prev, trainee]);
//   };

//   const refreshData = () => {
//     // Force re-render by updating state
//     setEnrolledTrainees([...enrolledTrainees]);
//     setUnenrolledTrainees([...unenrolledTrainees]);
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
//                     {" "}
//                     <ScheduleDetail
//                       setScheduleId={(id) => {
//                         setScheduleId(id);
//                         // Reset trainee lists when a new schedule is selected
//                         setEnrolledTrainees([]);
//                         setUnenrolledTrainees([]);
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
//                                 unenrolledTrainees={unenrolledTrainees}
//                                 onEnroll={handleEnroll}
//                               />
//                             </div>
//                           </div>
//                         </div>

//                         {/* UnEnrolled List */}
//                         <div className="col-md-4">
//                           <div className="card shadow-sm">
//                             <div className="card-header">
//                               <h5 className="card-title">Assigned Trainees</h5>
//                             </div>
//                             <div className="card-body">
//                               <UnEnrolledList
//                                 scheduleId={scheduleId}
//                                 enrolledTrainees={enrolledTrainees}
//                                 onUnenroll={handleUnenroll}
//                                 refreshData={refreshData}
//                               />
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
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

const EnrollmentPage = () => {
  const [scheduleId, setScheduleId] = useState(null); // Selected schedule ID
  const [enrolledTrainees, setEnrolledTrainees] = useState([]); // List of enrolled trainees
  const [unenrolledTrainees, setUnenrolledTrainees] = useState([]); // List of unenrolled trainees
  const [loading, setLoading] = useState(false); // Loading state
  const [error, setError] = useState(null); // Error state

  // Fetch enrolled and unenrolled trainees when scheduleId changes
  useEffect(() => {
    const fetchTrainees = async () => {
      if (!scheduleId) return;

      setLoading(true);
      setError(null);

      try {
        const enrolledResponse = await axios.get(
          `/api/enrollments/enrolled/${scheduleId}`
        );
        const unenrolledResponse = await axios.get(
          `/api/enrollments/unenrolled/${scheduleId}`
        );

        setEnrolledTrainees(enrolledResponse.data);
        setUnenrolledTrainees(unenrolledResponse.data);
      } catch (err) {
        console.error("Error fetching trainees:", err);
        setError("Failed to fetch trainees. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchTrainees();
  }, [scheduleId]); // Fetch when scheduleId changes

  const handleEnroll = (trainee) => {
    // Move trainee from unenrolled to enrolled
    setUnenrolledTrainees((prev) =>
      prev.filter((t) => t.trainee_id !== trainee.trainee_id)
    );
    setEnrolledTrainees((prev) => [...prev, trainee]);
  };

  const handleUnenroll = (trainee) => {
    // Move trainee from enrolled to unenrolled
    setEnrolledTrainees((prev) =>
      prev.filter((t) => t.trainee_id !== trainee.trainee_id)
    );
    setUnenrolledTrainees((prev) => [...prev, trainee]);
  };

  return (
    <div className="content-wrapper">
      <section className="content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-12">
              <div className="card">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <h4 className="card-title">Assign Trainees</h4>
                </div>
                <div className="card-body">
                  <div>
                    <ScheduleDetail
                      setScheduleId={(id) => {
                        setScheduleId(id);
                        // Reset trainee lists when a new schedule is selected
                        setEnrolledTrainees([]);
                        setUnenrolledTrainees([]);
                      }}
                    />
                  </div>
                  <div>
                    {scheduleId ? (
                      <div className="row">
                        {/* Enrollment Form */}
                        <div className="col-md-8">
                          <div className="card shadow-sm">
                            <div className="card-header">
                              <h5 className="card-title">Assign Trainees</h5>
                            </div>
                            <div className="card-body">
                              <EnrollmentForm
                                scheduleId={scheduleId}
                                unenrolledTrainees={unenrolledTrainees}
                                onEnroll={handleEnroll}
                              />
                            </div>
                          </div>
                        </div>

                        {/* UnEnrolled List */}
                        <div className="col-md-4">
                          <div className="card shadow-sm">
                            <div className="card-header">
                              <h5 className="card-title">Assigned Trainees</h5>
                            </div>
                            <div className="card-body">
                              <UnEnrolledList
                                scheduleId={scheduleId}
                                enrolledTrainees={enrolledTrainees}
                                onUnenroll={handleUnenroll}
                                refreshData={() => {
                                  setEnrolledTrainees([...enrolledTrainees]); // Force a re-render
                                  setUnenrolledTrainees([
                                    ...unenrolledTrainees,
                                  ]);
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="alert alert-info text-center">
                        Please select a schedule to manage enrollments.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EnrollmentPage;
