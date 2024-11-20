import React from "react";
import { useParams } from "react-router-dom";
import EnrollmentForm from "../components/Enrollment/EnrollmentForm";
//import EnrollmentList from "../components/Enrollment/EnrollmentList";

const EnrollmentPage = () => {
  const { scheduleId } = useParams(); // Get scheduleId from the URL

  return (
    <div>
      <h1>Enrollment Page</h1>
      <EnrollmentForm scheduleId={scheduleId} />
      {/* <EnrollmentList scheduleId={scheduleId} /> */}
    </div>
  );
};

export default EnrollmentPage;
