// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const EnrollmentList = ({ scheduleId }) => {
//   const [eligibleTrainees, setEligibleTrainees] = useState([]);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchEligibleTrainees = async () => {
//       try {
//         const response = await axios.get(
//           `http://localhost:5000/api/enrollments/${scheduleId}/eligible-trainees`
//         );
//         setEligibleTrainees(response.data); // Set the eligible trainees
//       } catch (err) {
//         setError(err.response?.data?.message || "Something went wrong");
//       }
//     };

//     if (scheduleId) {
//       fetchEligibleTrainees();
//     }
//   }, [scheduleId]);

//   return (
//     <div>
//       <h2>Eligible Trainees</h2>
//       {error && <p style={{ color: "red" }}>{error}</p>}
//       {eligibleTrainees.length > 0 ? (
//         <ul>
//           {eligibleTrainees.map((trainee) => (
//             <li key={trainee.trainee_id}>
//               {trainee.full_name} - {trainee.phone}
//             </li>
//           ))}
//         </ul>
//       ) : (
//         <p>No eligible trainees found.</p>
//       )}
//     </div>
//   );
// };

// export default EnrollmentList;

import React from "react";

const UnEnrolledList = ({
  scheduleId,
  enrolledTrainees,
  onUnenroll,
  refreshData,
}) => {
  const handleUnenrollClick = (trainee) => {
    onUnenroll(trainee); // Handle unenroll
    refreshData(); // Refresh data to update the UI
  };

  return (
    <div>
      <h2>Enrolled Trainees1</h2>
      {enrolledTrainees.length > 0 ? (
        <ul>
          {enrolledTrainees.map((trainee) => (
            <li key={trainee.trainee_id}>
              {trainee.full_name} - {trainee.phone}
              <button onClick={() => handleUnenrollClick(trainee)}>
                Unenroll
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p>No enrolled trainees found.</p>
      )}
    </div>
  );
};

export default UnEnrolledList;
