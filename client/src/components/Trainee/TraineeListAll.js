// import React, { useState } from "react";
// import { FaEdit, FaTrash } from "react-icons/fa";
// // import DeleteTrainee from "./DeleteTrainee";

// const TraineeListAll = ({ trainees, onEditClick, onDelete }) => {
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
//                     ? latestJobDetail.organization_id?.org_name_en || "N/A"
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

// export default TraineeListAll;
import React, { useState, useEffect } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import axios from "axios";
import { Table, Card } from "react-bootstrap";

const TraineeListAll = ({ onEditClick, onDeleteClick }) => {
  const [trainees, setTrainees] = useState([]);
  const [filter, setFilter] = useState("");

  // Fetch trainees function
  const fetchTrainees = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/trainees");
      setTrainees(response.data);
    } catch (error) {
      console.error("Error fetching trainees:", error);
    }
  };

  // Fetch trainees on component mount
  useEffect(() => {
    fetchTrainees();
  }, []);

  // // Delete trainee function
  // const handleDelete = async (traineeId) => {
  //   console.log("Attempting to delete Trainee ID:", traineeId);

  //   try {
  //     if (window.confirm("Are you sure you want to delete this trainee?")) {
  //       const response = await axios.delete(`http://localhost:3000/api/trainees/${traineeId}`);

  //       console.log("Delete Response:", response.data);

  //       if (response.status === 200) {
  //         alert("Trainee deleted successfully!");
  //         fetchTrainees(); // Refresh the list after deletion
  //       }
  //     }
  //   } catch (error) {
  //     console.error("Error deleting trainee:", error.response?.data || error.message);
  //     alert(`Failed to delete trainee: ${error.response?.data?.message || "Unknown error"}`);
  //   }
  // };

  // Filter trainees based on name
  const filteredTrainees = trainees.filter((trainee) =>
    `${trainee.first_name.en} ${trainee.middle_name.en} ${trainee.last_name.en}`
      .toLowerCase()
      .includes(filter.toLowerCase())
  );

//   // Handle edit trainee
// const handleEdit = async (trainee) => {
//   try {
//     const updatedTrainee = {
//       first_name: { en: trainee.first_name.en, am: trainee.first_name.am },
//       middle_name: { en: trainee.middle_name.en, am: trainee.middle_name.am },
//       last_name: { en: trainee.last_name.en, am: trainee.last_name.am },
//       gender: { en: trainee.gender.en, am: trainee.gender.am },
//       phone: trainee.phone,
//       email: trainee.email,
//       national_id: trainee.national_id,
//     };

//     const response = await axios.patch(`/api/trainees/${trainee._id}`, updatedTrainee, {
//       headers: { "Content-Type": "application/json" },
//     });

//     if (response.status === 200) {
//       alert("Trainee updated successfully!");
//       // onRefresh();
//     }
//   } catch (error) {
//     console.error("Error updating trainee:", error);
//     alert("Failed to update trainee.");
//   }
// };

  return (
    <Card className="shadow">
      <Card.Body>
        <Table striped bordered hover responsive>
          <thead className="bg-primary text-white">
            <tr>
              <th>#</th>
              <th>
                Full Name
                <input
                  type="text"
                  className="form-control form-control-sm mt-2"
                  placeholder="Filter by name"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                />
              </th>
              <th>ሙሉ ስም</th>
              <th>Gender</th>
              <th>ፆታ</th>
              <th>Phone</th>
              <th>Email</th>
              <th>National ID</th>
              <th>Organization</th>
              <th>Responsibility</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTrainees.length === 0 ? (
              <tr>
                <td colSpan="12" className="text-center text-muted">
                  No trainees match the filter
                </td>
              </tr>
            ) : (
              filteredTrainees.map((trainee, index) => {
                const latestJobDetail =
                  trainee.job_detail && trainee.job_detail.length > 0
                    ? trainee.job_detail[trainee.job_detail.length - 1]
                    : null;

                return (
                  <tr key={trainee._id}>
                    <td>{index + 1}</td>
                    <td>
                      {`${trainee.first_name.en} ${trainee.middle_name.en} ${trainee.last_name.en}`}
                    </td>
                    <td>
                      {`${trainee.first_name.am} ${trainee.middle_name.am} ${trainee.last_name.am}`}
                    </td>
                    <td>{trainee.gender.en}</td>
                    <td>{trainee.gender.am}</td>
                    <td>{trainee.phone}</td>
                    <td>{trainee.email || "N/A"}</td>
                    <td>{trainee.national_id || "N/A"}</td>
                    <td>
      {trainee.job_detail.length > 0 && trainee.job_detail[0].organization_id
        ? trainee.job_detail[0].organization_id.org_name_am
        : "N/A"}
    </td>
                    <td>{latestJobDetail?.responsibility || "N/A"}</td>
                    <td>{latestJobDetail?.description || "N/A"}</td>
                    <td>
                      <FaEdit
                        className="text-primary me-3"
                        style={{ cursor: "pointer" }}
                        title="Edit Trainee"
                        onClick={() => onEditClick(trainee)} // Call the onEditClick prop

                        // onClick={() => handleEdit(trainee)}
                      />
                      <FaTrash
                        className="text-danger"
                        style={{ cursor: "pointer" }}
                        title="Delete Trainee"
                        onClick={() => onDeleteClick(trainee._id)} // Call the onDeleteClick prop

                        // onClick={() => handleDelete(trainee._id)}
                      />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
};

export default TraineeListAll;


