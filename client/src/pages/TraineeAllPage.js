// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import TraineeForm from "../components/Trainee/TraineeForm"; // Import TraineeForm
// import TraineeListAll from "../components/Trainee/TraineeListAll";

// const TraineeAllPage = ({ org_id }) => {
//   // Receive org_id as a prop
//   const [trainees, setTrainees] = useState([]);
//   const [currentTrainee, setCurrentTrainee] = useState(null);
//   const [showModal, setShowModal] = useState(false); // State to control modal visibility

//   const fetchTrainees = async () => {
//     try {
//       const response = await axios.get("/api/trainees");
//       setTrainees(response.data);
//     } catch (error) {
//       console.error("Error fetching trainees:", error);
//     }
//   };

//   useEffect(() => {
//     fetchTrainees();
//   }, []);

//   const handleTraineeSubmit = () => {
//     fetchTrainees(); // Refresh the trainee list after submitting
//     setCurrentTrainee(null); // Reset current trainee after submission
//   };

//   const handleAddTrainee = () => {
//     setShowModal(true); // Show the form to add a new trainee
//   };

//   return (
//     <div className="content-wrapper">
//       <section className="content">
//         <div className="container-fluid">
//           <div className="row">
//             <div className="col-md-12">
//               <div className="card">
//                 <div className="card-header">
//                   <h3 className="card-title">Trainee Management</h3>
//                 </div>
//                 <div className="card-body">
//                   {/* Show TraineeForm modal when showModal is true */}

//                   {/* Trainee List */}
//                   <TraineeListAll
//                     trainees={trainees}
//                     onEditClick={(trainee) => setCurrentTrainee(trainee)}
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default TraineeAllPage;
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// // import * as Trainees from "../components/Trainee"; // Assuming your Trainee components are here
// import UpdateTrainee from "../components/Trainee/UpdateTrainee"
// import TraineeListAll from "../components/Trainee/TraineeListAll"


// const TraineeAllPage = () => {
//   const [trainees, setTrainees] = useState([]);
//   const [currentTrainee, setCurrentTrainee] = useState(null);
//   const [showUpdateModal, setShowUpdateModal] = useState(false); // Modal state for updating trainee

//   // Fetch trainees on component mount
//   useEffect(() => {
//     fetchTrainees();
//   }, []);

//   // Fetch trainee list from API
//   const fetchTrainees = async () => {
//     try {
//       const response = await axios.get("/api/trainees");
//       setTrainees(response.data);
//     } catch (error) {
//       console.error("Error fetching trainees:", error);
//     }
//   };

//   const handleUpdate = () => {
//     fetchTrainees(); // Refetch the trainees after updating
//     setShowUpdateModal(false); // Close the modal after updating
//   };

//   const handleDelete = async (traineeId) => {
//     if (window.confirm("Are you sure you want to delete this trainee?")) {
//       try {
//         await axios.delete(`/api/trainees/${traineeId}`);
//         fetchTrainees(); // Refetch trainees after deletion
//         alert("Trainee deleted successfully");
//       } catch (error) {
//         console.error("Error deleting trainee:", error);
//         alert("Failed to delete trainee");
//       }
//     }
//   };

//   return (
//     <div className="content-wrapper">
//       <section className="content">
//         <div className="container-fluid">
//           <div className="row">
//             <div className="col-md-12">
//               <div className="card">
//                 <div className="card-header">
//                   <h3 className="card-title" align="center">
//                     Trainee Management
//                   </h3>
//                 </div>
//                 <div className="card-body">
//                   {/* Show UpdateTrainee modal when currentTrainee is selected */}
//                   {currentTrainee && showUpdateModal && (
//                     <UpdateTrainee
//                       currentTrainee={currentTrainee}
//                       onUpdate={handleUpdate}
//                       setCurrentTrainee={setCurrentTrainee}
//                     />
//                   )}
//                   {/* List of trainees */}
//                   <TraineeListAll
//                     trainees={trainees}
//                     onEditClick={(trainee) => {
//                       setCurrentTrainee(trainee);
//                       setShowUpdateModal(true); // Show the update modal
//                     }}
//                     onDeleteClick={handleDelete} // Delete trainee
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default TraineeAllPage;

import React, { useState, useEffect } from "react";
import axios from "axios";
// import * as Trainees from "../components/Trainee"; // Assuming your Trainee components are here
import UpdateTrainee from "../components/Trainee/UpdateTrainee"
import TraineeListAll from "../components/Trainee/TraineeListAll"

const TraineeAllPage = () => {
  const [trainees, setTrainees] = useState([]);
  const [currentTrainee, setCurrentTrainee] = useState(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false); // Modal state for updating trainee

  // Fetch trainees on component mount
  useEffect(() => {
    fetchTrainees();
  }, []);

  // Fetch trainee list from API
  const fetchTrainees = async () => {
    try {
      const response = await axios.get("/api/trainees");
      setTrainees(response.data);
    } catch (error) {
      console.error("Error fetching trainees:", error);
    }
  };

  // const handleUpdate = () => {
  //   fetchTrainees(); // Refetch the trainees after updating
  //   setShowUpdateModal(false); // Close the modal after updating
  // };
  const handleUpdate = (updatedTrainee) => {
    setTrainees((prevTrainees) =>
      prevTrainees.map((trainee) =>
        trainee._id === updatedTrainee._id ? updatedTrainee : trainee
      )
    );
    // fetchTrainees()
    setShowUpdateModal(false); // Close the modal
    setCurrentTrainee(null); // Clear selection
  };
  

  // const handleDelete = async (traineeId) => {
  //   if (window.confirm("Are you sure you want to delete this trainee?")) {
  //     try {
  //       await axios.delete(`/api/trainees/${traineeId}`);
  //       // Optimistically remove the trainee from the list
  //       setTrainees((prevTrainees) => prevTrainees.filter((t) => t._id !== traineeId));
  //       alert("Trainee deleted successfully");
  //     } catch (error) {
  //       console.error("Error deleting trainee:", error);
  //       alert("Failed to delete trainee");
  //     }
  //   }
  // };

  // const handleDelete = async (traineeId) => {
  //   if (window.confirm("Are you sure you want to delete this trainee?")) {
  //     try {
  //       const response = await axios.delete(`/api/trainees/${traineeId}`);
  //       alert(response.data.message); // Show the success message
  //       setTrainees((prevTrainees) => prevTrainees.filter((t) => t._id !== traineeId));
  //     } catch (error) {
  //       alert(error.response?.data?.message || "Failed to delete trainee");
  //     }
  //   }
  // };
  
  const handleDelete = async (traineeId) => {
    if (!window.confirm("Are you sure you want to delete this trainee?")) return;
  
    try {
      const response = await axios.delete(`/api/trainees/${traineeId}`);
      alert(response.data.message); // Show success message
  
      // Remove the trainee from state
      setTrainees((prevTrainees) =>
        prevTrainees.filter((t) => t._id !== traineeId)
      );
  
    } catch (error) {
      if (error.response) {
        // If the error has a response, show the message from the backend
        alert(error.response.data.message);
      } else {
        alert("Failed to delete trainee due to a network or server issue.");
      }
      console.error("Error deleting trainee:", error);
    }
  };
  
  
  

  return (
    <div className="content-wrapper">
      <section className="content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-12">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title" align="center">
                    Trainee Management
                  </h3>
                </div>
                <div className="card-body">
                  {/* Show UpdateTrainee modal when currentTrainee is selected */}
                  {currentTrainee && showUpdateModal && (
                    <UpdateTrainee
                      currentTrainee={currentTrainee}
                      onUpdate={handleUpdate}
                      setCurrentTrainee={setCurrentTrainee}
                    />
                  )}
                  {/* List of trainees */}
                  <TraineeListAll
                    trainees={trainees}
                    onEditClick={(trainee) => {
                      setCurrentTrainee(trainee);
                      setShowUpdateModal(true); // Show the update modal
                    }}
                    onDeleteClick={handleDelete} // Delete trainee
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TraineeAllPage;


