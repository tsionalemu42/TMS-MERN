// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import TraineeForm from "../components/Trainee/TraineeForm";
// import TraineeList from "../components/Trainee/TraineeList";

// const TraineePage = ({ org_id, phone }) => {
//   console.log("Organization ID passed to TraineeForm:", org_id);
//   const [trainees, setTrainees] = useState([]); // List of trainees
//   const [currentTrainee, setCurrentTrainee] = useState(null); // Trainee being edited
//   const [error, setError] = useState(""); // Error messages

//   // Fetch trainees based on org_id and phone
//   const fetchTrainees = async () => {
//     setError(""); // Reset errors
//     try {
//       const response = await axios.get("/api/trainees", {
//         params: { org_id, phone },
//       });
//       setTrainees(response.data);
//     } catch (error) {
//       console.error("Error fetching trainees:", error);
//       setError("Failed to fetch trainees. Please try again.");
//     }
//   };

//   // Fetch trainees on initial load or when org_id or phone changes
//   useEffect(() => {
//     fetchTrainees();
//   }, [org_id, phone]);

//   // Handle form submission and refresh trainee list
//   const handleTraineeSubmit = () => {
//     fetchTrainees();
//     setCurrentTrainee(null); // Reset current trainee after submission
//   };

//   return (
//     <div className="content-wrapper">
//       <section className="content">
//         <div className="container-fluid">
//           <div className="row">
//             <div className="col-md-12">
//               <div className="card">
//                 <div className="card-header d-flex justify-content-between align-items-center">
//                   <h3 className="card-title">Trainee Management</h3>
//                 </div>
//                 <div className="card-body">
//                   {/* Form for adding/editing trainees */}
//                   <TraineeForm
//                     onTraineeSubmit={handleTraineeSubmit}
//                     currentTrainee={currentTrainee}
//                     organization_id={org_id}
//                     phone={phone}
//                   />

//                   {/* Display error messages */}
//                   {error && <div className="alert alert-danger">{error}</div>}

//                   {/* List of trainees */}
//                   <TraineeList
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

// export default TraineePage;

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import TraineeForm from "../components/Trainee/TraineeForm";
// import TraineeList from "../components/Trainee/TraineeList";

// const TraineePage = ({ org_id, phone }) => {
//   const [trainees, setTrainees] = useState([]); // List of trainees
//   const [currentTrainee, setCurrentTrainee] = useState(null); // Trainee being edited
//   const [error, setError] = useState(""); // Error messages

//   // Log the org_id every time it changes
//   useEffect(() => {
//     console.log("Organization ID passed to TraineePage:", org_id);
//   }, [org_id]);

//   // Fetch trainees based on org_id and phone
//   const fetchTrainees = async () => {
//     setError(""); // Reset errors
//     try {
//       const response = await axios.get("/api/trainees", {
//         params: { org_id, phone },
//       });
//       setTrainees(response.data);
//     } catch (error) {
//       console.error("Error fetching trainees:", error);
//       setError("Failed to fetch trainees. Please try again.");
//     }
//   };

//   // Fetch trainees on initial load or when org_id or phone changes
//   useEffect(() => {
//     fetchTrainees();
//   }, [org_id, phone]);

//   // Handle form submission and refresh trainee list
//   const handleTraineeSubmit = () => {
//     fetchTrainees();
//     setCurrentTrainee(null); // Reset current trainee after submission
//   };

//   return (
//     <div className="content-wrapper">
//       <section className="content">
//         <div className="container-fluid">
//           <div className="row">
//             <div className="col-md-12">
//               <div className="card">
//                 <div className="card-header d-flex justify-content-between align-items-center">
//                   <h3 className="card-title">Trainee Management</h3>
//                 </div>
//                 <div className="card-body">
//                   {/* Form for adding/editing trainees */}
//                   <TraineeForm
//                     onTraineeSubmit={handleTraineeSubmit}
//                     currentTrainee={currentTrainee}
//                     organization_id={org_id}
//                     phone={phone}
//                   />

//                   {/* Display error messages */}
//                   {error && <div className="alert alert-danger">{error}</div>}

//                   {/* List of trainees */}
//                   <TraineeList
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

// export default TraineePage;

import React, { useState, useEffect } from "react";
import axios from "axios";
import TraineeForm from "../components/Trainee/TraineeForm";
import TraineeList from "../components/Trainee/TraineeList";

const TraineePage = ({ org_id, phone }) => {
  const [trainees, setTrainees] = useState([]); // List of trainees
  const [currentTrainee, setCurrentTrainee] = useState(null); // Trainee being edited
  const [error, setError] = useState(""); // Error messages

  // Log the org_id and phone for debugging
  useEffect(() => {
    console.log("Organization ID passed to TraineePage:", org_id);
    console.log("Phone passed to TraineePage:", phone);
  }, [org_id, phone]);

  // Fetch trainees based on org_id and phone
  const fetchTrainees = async () => {
    setError(""); // Reset errors
    try {
      const response = await axios.get("/api/trainees", {
        params: { org_id, phone },
      });
      setTrainees(response.data);
    } catch (error) {
      console.error("Error fetching trainees:", error);
      setError("Failed to fetch trainees. Please try again.");
    }
  };

  // Fetch trainees on initial load or when org_id or phone changes
  useEffect(() => {
    if (org_id && phone) {
      fetchTrainees();
    } else {
      setError("Organization ID or phone is missing.");
    }
  }, [org_id, phone]);

  // Handle form submission and refresh trainee list
  const handleTraineeSubmit = (newTrainee) => {
    // Optionally send the new trainee data to the backend here
    setTrainees((prevTrainees) => [...prevTrainees, newTrainee]);
    setCurrentTrainee(null); // Reset current trainee after submission
  };

  return (
    <div className="content-wrapper">
      <section className="content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-12">
              <div className="card">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <h3 className="card-title">Trainee Management</h3>
                </div>
                <div className="card-body">
                  {/* Form for adding/editing trainees */}
                  <TraineeForm
                    onTraineeSubmit={handleTraineeSubmit}
                    currentTrainee={currentTrainee}
                    organization_id={org_id}
                    phone={phone}
                  />

                  {/* Display error messages */}
                  {error && <div className="alert alert-danger">{error}</div>}

                  {/* List of trainees */}
                  <TraineeList
                    trainees={trainees}
                    onEditClick={(trainee) => setCurrentTrainee(trainee)}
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

export default TraineePage;
