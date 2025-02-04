// import React, { useState } from "react";
// import { FaEdit, FaTrash } from "react-icons/fa";
// import DeleteTrainee from "./DeleteTrainee";

// const TraineeList = ({ trainees, onEditClick, onDelete }) => {
//   const [filter, setFilter] = useState(""); // State for filtering trainees

//   // Filtered trainees based on the input
//   const filteredTrainees = trainees.filter((trainee) =>
//     `${trainee.first_name.en} ${trainee.middle_name.en} ${trainee.last_name.en}`
//       .toLowerCase()
//       .includes(filter.toLowerCase())
//   );

//   if (filteredTrainees.length === 0) {
//     return <p>No trainees match the filter</p>;
//   }

//   return (
//     <div className="card-body">
//       <table className="table table-bordered table-striped">
//         <thead className="bg-primary text-white">
//           <tr>
//             <th>#</th>
//             <th>First Name</th>
//             <th>Middle Name</th>
//             <th>Last Name</th>
//             <th>Gender</th>
//             <th>Phone</th>
//             <th>Email</th>
//             <th>National ID</th>
//             <th>Organization</th>
//             <th>Responsibility</th>
//             <th>Description</th>
//             <th style={{ width: "15%" }}>Actions</th>
//           </tr>
//           <tr>
//             <td colSpan="12">
//               <input
//                 type="text"
//                 className="form-control form-control-sm mt-2"
//                 placeholder="Filter trainees by name"
//                 value={filter}
//                 onChange={(e) => setFilter(e.target.value)}
//               />
//             </td>
//           </tr>
//         </thead>
//         <tbody>
//           {filteredTrainees.map((trainee, index) => {
//             // Get the most recent job detail entry
//             const latestJobDetail =
//               trainee.job_detail && trainee.job_detail.length > 0
//                 ? trainee.job_detail[trainee.job_detail.length - 1]
//                 : null;

//             return (
//               <tr key={trainee._id}>
//                 <td>{index + 1}</td>
//                 <td>{trainee.first_name.en}</td>
//                 <td>{trainee.middle_name.en}</td>
//                 <td>{trainee.last_name.en}</td>
//                 <td>{trainee.gender.en}</td>
//                 <td>{trainee.phone}</td>
//                 <td>{trainee.email}</td>
//                 <td>{trainee.national_id}</td>
//                 <td>
//                   {latestJobDetail
//                     ? latestJobDetail.organization_id?.org_name_eng || "N/A"
//                     : "N/A"}
//                 </td>
//                 <td>
//                   {latestJobDetail ? latestJobDetail.responsibility : "N/A"}
//                 </td>
//                 <td>{latestJobDetail ? latestJobDetail.description : "N/A"}</td>
//                 <td>
//                   <FaEdit
//                     className="text-primary me-3"
//                     style={{ cursor: "pointer" }}
//                     title="Edit Trainee"
//                     onClick={() => onEditClick(trainee)}
//                   />
//                   <FaTrash
//                     className="text-danger"
//                     style={{ cursor: "pointer" }}
//                     title="Delete Trainee"
//                     onClick={() => onDelete(trainee._id)} // Call the delete handler
//                   />
//                 </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default TraineeList;

import React, { useState, useEffect } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import DeleteTrainee from "./DeleteTrainee";

const TraineeList = ({ trainees, onEditClick, onDelete, newTrainee }) => {
  const [filter, setFilter] = useState(""); // State for filtering trainees
  const [traineesList, setTraineesList] = useState(trainees); // State to store the trainees

  // Filtered trainees based on the input
  const filteredTrainees = traineesList.filter((trainee) =>
    `${trainee.first_name.en} ${trainee.middle_name.en} ${trainee.last_name.en}`
      .toLowerCase()
      .includes(filter.toLowerCase())
  );

  // Update the trainee list with the newly added trainee
  useEffect(() => {
    if (newTrainee) {
      setTraineesList([newTrainee]); // Only show the newly added trainee
    }
  }, [newTrainee]);

  if (filteredTrainees.length === 0) {
    return <p>No trainees match the filter</p>;
  }

  return (
    <div className="card-body">
      <table className="table table-bordered table-striped">
        <thead className="bg-primary text-white">
          <tr>
            <th>#</th>
            <th>First Name</th>
            <th>Middle Name</th>
            <th>Last Name</th>
            <th>Gender</th>
            <th>Phone</th>
            <th>Email</th>
            <th>National ID</th>
            <th>Organization</th>
            <th>Responsibility</th>
            <th>Description</th>
            <th style={{ width: "15%" }}>Actions</th>
          </tr>
          <tr>
            <td colSpan="12">
              <input
                type="text"
                className="form-control form-control-sm mt-2"
                placeholder="Filter trainees by name"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
            </td>
          </tr>
        </thead>
        <tbody>
          {filteredTrainees.map((trainee, index) => {
            // Get the most recent job detail entry
            const latestJobDetail =
              trainee.job_detail && trainee.job_detail.length > 0
                ? trainee.job_detail[trainee.job_detail.length - 1]
                : null;

            return (
              <tr key={trainee._id}>
                <td>{index + 1}</td>
                <td>{trainee.first_name.en}</td>
                <td>{trainee.middle_name.en}</td>
                <td>{trainee.last_name.en}</td>
                <td>{trainee.gender.en}</td>
                <td>{trainee.phone}</td>
                <td>{trainee.email}</td>
                <td>{trainee.national_id}</td>
                <td>
                  {latestJobDetail
                    ? latestJobDetail.organization_id?.org_name_eng || "N/A"
                    : "N/A"}
                </td>
                <td>
                  {latestJobDetail ? latestJobDetail.responsibility : "N/A"}
                </td>
                <td>{latestJobDetail ? latestJobDetail.description : "N/A"}</td>
                <td>
                  <FaEdit
                    className="text-primary me-3"
                    style={{ cursor: "pointer" }}
                    title="Edit Trainee"
                    onClick={() => onEditClick(trainee)}
                  />
                  <FaTrash
                    className="text-danger"
                    style={{ cursor: "pointer" }}
                    title="Delete Trainee"
                    onClick={() => onDelete(trainee._id)} // Call the delete handler
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default TraineeList;
