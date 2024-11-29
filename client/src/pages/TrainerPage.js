// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import AddTrainer from "../components/Trainer/AddTrainer";
// import UpdateTrainer from "../components/Trainer/UpdateTrainer";
// import TrainerList from "../components/Trainer/TrainerList";

// const TrainerPage = () => {
//   const [trainers, setTrainers] = useState([]);
//   const [currentTrainer, setCurrentTrainer] = useState(null);

//   // Fetch trainers on component mount
//   useEffect(() => {
//     fetchTrainers();
//   }, []);

//   // Fetch trainer list from API
//   const fetchTrainers = async () => {
//     try {
//       const response = await axios.get("/api/trainers");
//       if (Array.isArray(response.data)) {
//         setTrainers(response.data);
//       } else {
//         console.error("Data fetched is not an array:", response.data);
//       }
//     } catch (error) {
//       console.error("Error fetching trainers:", error);
//     }
//   };

//   // Handle trainer updates
//   const handleUpdateTrainer = async (id, updatedData) => {
//     try {
//       await axios.patch(`/api/trainers/${id}`, updatedData);
//       fetchTrainers(); // Refresh the trainer list
//       setCurrentTrainer(null); // Clear current trainer
//     } catch (error) {
//       console.error("Error updating trainer:", error);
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
//                   <h3 className="card-title">Trainer Management</h3>
//                 </div>
//                 <div className="card-body">
//                   {/* Add New Trainer Form */}
//                   <AddTrainer onAdd={fetchTrainers} />

//                   {/* Update Trainer Form */}
//                   {currentTrainer && (
//                     <UpdateTrainer
//                       currentTrainer={currentTrainer}
//                       onUpdate={handleUpdateTrainer}
//                       setCurrentTrainer={setCurrentTrainer}
//                     />
//                   )}

//                   {/* Trainer List */}
//                   <TrainerList
//                     trainers={trainers}
//                     onEditClick={(trainer) => setCurrentTrainer(trainer)}
//                     onDelete={fetchTrainers} // Refresh list after delete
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

// export default TrainerPage;

import React, { useState, useEffect } from "react";
import axios from "axios";
import AddTrainer from "../components/Trainer/AddTrainer";
import UpdateTrainer from "../components/Trainer/UpdateTrainer";
import TrainerList from "../components/Trainer/TrainerList";

const TrainerPage = () => {
  const [trainers, setTrainers] = useState([]);
  const [showModal, setShowModal] = useState(false); // State to control modal visibility
  const [currentTrainer, setCurrentTrainer] = useState(null);

  // Fetch trainers on component mount
  useEffect(() => {
    fetchTrainers();
  }, []);

  // Fetch trainer list from API
  const fetchTrainers = async () => {
    try {
      const response = await axios.get("/api/trainers");
      if (Array.isArray(response.data)) {
        setTrainers(response.data);
      } else {
        console.error("Data fetched is not an array:", response.data);
      }
    } catch (error) {
      console.error("Error fetching trainers:", error);
    }
  };

  // Handle adding a new trainer
  const handleAddTrainer = async (newTrainer) => {
    try {
      await axios.post("/api/trainers", newTrainer);
      setShowModal(false); // Close modal after successful addition
      fetchTrainers(); // Refresh the list
    } catch (error) {
      console.error("Error adding trainer:", error);
    }
  };

  // Handle trainer updates
  const handleUpdateTrainer = async (id, updatedData) => {
    try {
      await axios.patch(`/api/trainers/${id}`, updatedData);
      fetchTrainers(); // Refresh the trainer list
      setCurrentTrainer(null); // Clear current trainer
    } catch (error) {
      console.error("Error updating trainer:", error);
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
                  <h3 className="card-title">Trainer Management</h3>
                  <button
                    className="btn btn-primary"
                    onClick={() => setShowModal(true)} // Toggle modal visibility
                  >
                    Add Trainer
                  </button>
                </div>
                <div className="card-body">
                  {/* Show AddTrainer modal when showModal is true */}
                  {showModal && (
                    <AddTrainer
                      onAdd={handleAddTrainer}
                      onClose={() => setShowModal(false)} // Close the modal
                    />
                  )}
                  {/* Update Trainer Form */}
                  {currentTrainer && (
                    <UpdateTrainer
                      currentTrainer={currentTrainer}
                      onUpdate={handleUpdateTrainer}
                      setCurrentTrainer={setCurrentTrainer}
                    />
                  )}

                  {/* Trainer List */}
                  <TrainerList
                    trainers={trainers}
                    onEditClick={(trainer) => setCurrentTrainer(trainer)}
                    onRefresh={fetchTrainers} // Refresh list after delete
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

export default TrainerPage;
