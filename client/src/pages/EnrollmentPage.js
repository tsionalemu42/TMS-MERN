// import React from "react";
// import { useParams } from "react-router-dom";
// import EnrollmentForm from "../components/Enrollment/EnrollmentForm";
// import ScheduleDetail from "../components/Schedule/ScheduleDetail";
// //import EnrollmentList from "../components/Enrollment/EnrollmentList";

// const EnrollmentPage = () => {
//   const { scheduleId } = useParams(); // Get scheduleId from the URL

//   return (
//     <div>
//       <h1>Enrollment Page</h1>
//       <ScheduleDetail />
//       <EnrollmentForm scheduleId={scheduleId} />
//       {/* <EnrollmentList scheduleId={scheduleId} /> */}
//     </div>
//   );
// };

// export default EnrollmentPage;

import React, { useState } from "react";
import EnrollmentForm from "../components/Enrollment/EnrollmentForm";
import ScheduleDetail from "../components/Schedule/ScheduleDetail";
import EnrollmentList from "../components/Enrollment/EnrollmentList";
import UnEnrolledList from "../components/Enrollment/UnEnrolledList";

const EnrollmentPage = () => {
  const [scheduleId, setScheduleId] = useState(null); // State to manage the selected schedule ID

  return (
    <div>
      <h1>Enrollment Page</h1>
      {/* Pass setScheduleId to allow ScheduleDetail to update it */}
      <ScheduleDetail setScheduleId={setScheduleId} />
      {/* Pass the current scheduleId to EnrollmentForm */}
      {scheduleId && <EnrollmentForm scheduleId={scheduleId} />}
      <EnrollmentList />

      {/* UnEnrolled List Component */}
      {scheduleId && <UnEnrolledList scheduleId={scheduleId} />}
    </div>
  );
};

export default EnrollmentPage;
