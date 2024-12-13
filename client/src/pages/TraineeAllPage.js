// // src/pages/TraineePage.js
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import TraineeForm from '../components/Trainee/TraineeForm'; // Import TraineeForm
// import TraineeList from '../components/Trainee/TraineeList';

// const TraineePage = () => {
//     const [trainees, setTrainees] = useState([]);
//     const [currentTrainee, setCurrentTrainee] = useState(null);
//     const [showModal, setShowModal] = useState(false); // State to control modal visibility

//     const fetchTrainees = async () => {
//         try {
//             const response = await axios.get('/api/trainees');
//             setTrainees(response.data);
//         } catch (error) {
//             console.error('Error fetching trainees:', error);
//         }
//     };

//     useEffect(() => {
//         fetchTrainees();
//     }, []);

//     const handleTraineeSubmit = () => {
//         fetchTrainees(); // Refresh the trainee list after submitting
//         setCurrentTrainee(null); // Reset current trainee after submission
//     };

//     const handleAddTrainee = () => {
//         setShowModal(true); // Show the form to add a new trainee
//     };

//     return (
//         <div className="content-wrapper">
//             <section className="content">
//                 <div className="container-fluid">
//                     <div className="row">
//                         <div className="col-md-12">
//                             <div className="card">
//                                 <div className="card-header">
//                                     <h3 className="card-title">Trainee Management</h3>
//                                     <button
//                                         className="btn btn-primary"
//                                         onClick={handleAddTrainee} // Show the modal for adding a trainee
//                                     >
//                                         Add Trainee
//                                     </button>
//                                 </div>
//                                 <div className="card-body">
//                                     {/* Show TraineeForm modal when showModal is true */}
//                                     {showModal && (
//                                         <TraineeForm
//                                             onSubmit={handleTraineeSubmit}
//                                             currentTrainee={currentTrainee}
//                                             onClose={() => setShowModal(false)} // Close the modal
//                                         />
//                                     )}

//                                     {/* Trainee List */}
//                                     <TraineeList
//                                         trainees={trainees}
//                                         onEditClick={(trainee) => setCurrentTrainee(trainee)}
//                                     />
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default TraineePage;

import React, { useState, useEffect } from "react";
import axios from "axios";
import TraineeForm from "../components/Trainee/TraineeForm"; // Import TraineeForm
import TraineeListAll from "../components/Trainee/TraineeListAll";

const TraineeAllPage = ({ org_id }) => {
  // Receive org_id as a prop
  const [trainees, setTrainees] = useState([]);
  const [currentTrainee, setCurrentTrainee] = useState(null);
  const [showModal, setShowModal] = useState(false); // State to control modal visibility

  const fetchTrainees = async () => {
    try {
      const response = await axios.get("/api/trainees");
      setTrainees(response.data);
    } catch (error) {
      console.error("Error fetching trainees:", error);
    }
  };

  useEffect(() => {
    fetchTrainees();
  }, []);

  const handleTraineeSubmit = () => {
    fetchTrainees(); // Refresh the trainee list after submitting
    setCurrentTrainee(null); // Reset current trainee after submission
  };

  const handleAddTrainee = () => {
    setShowModal(true); // Show the form to add a new trainee
  };

  return (
    <div className="content-wrapper">
      <section className="content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-12">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Trainee Management</h3>
                </div>
                <div className="card-body">
                  {/* Show TraineeForm modal when showModal is true */}

                  {/* Trainee List */}
                  <TraineeListAll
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

export default TraineeAllPage;
