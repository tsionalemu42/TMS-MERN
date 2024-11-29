// // src/pages/TraineePage.js
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import TraineeForm from '../components/Trainee/TraineeForm'; // Import TraineeForm
// import TraineeList from '../components/Trainee/TraineeList';

// const TraineePage = () => {
//     const [trainees, setTrainees] = useState([]);
//     const [currentTrainee, setCurrentTrainee] = useState(null);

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

//     return (
//         <div className="trainee-management-container">
//             <style>
//                 {`
//                     .trainee-management-container {
//                         padding: 20px;
//                         max-width: 800px;
//                         margin: 0 auto;
//                         font-family: Arial, sans-serif;
//                     }

//                     .title {
//                         text-align: center;
//                         color: #333;
//                         margin-bottom: 20px;
//                     }

//                     .section {
//                         margin-bottom: 30px;
//                         padding: 15px;
//                         border: 1px solid #ccc;
//                         border-radius: 8px;
//                         background-color: #f9f9f9;
//                     }

//                     /* Two-column layout for form */
//                     .form-grid {
//                         display: grid;
//                         grid-template-columns: 1fr 1fr;
//                         gap: 10px;
//                     }

//                     .form-grid input[type="text"],
//                     .form-grid input[type="email"],
//                     .form-grid input[type="number"],
//                     .form-grid select,
//                     button {
//                         padding: 10px;
//                         border: 1px solid #ccc;
//                         border-radius: 4px;
//                         width: 100%;
//                     }

//                     button {
//                         background-color: #28a745;
//                         color: white;
//                         cursor: pointer;
//                     }

//                     button:hover {
//                         background-color: #218838;
//                     }

//                     /* Make button full-width if necessary */
//                     .form-grid button {
//                         grid-column: span 2;
//                     }
//                 `}
//             </style>

//             <h1 className="title">Trainee Management</h1>

//             <section className="section">
//                 <TraineeForm 
//                     onSubmit={handleTraineeSubmit} 
//                     currentTrainee={currentTrainee} 
//                 />
//             </section>

//             <section className="section">
//                 <TraineeList
//                     trainees={trainees}
//                     onEditClick={(trainee) => setCurrentTrainee(trainee)}
//                 />
//             </section>
//         </div>
//     );
// };

// export default TraineePage;


// src/pages/TraineePage.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TraineeForm from '../components/Trainee/TraineeForm'; // Import TraineeForm
import TraineeList from '../components/Trainee/TraineeList';

const TraineePage = () => {
    const [trainees, setTrainees] = useState([]);
    const [currentTrainee, setCurrentTrainee] = useState(null);
    const [showModal, setShowModal] = useState(false); // State to control modal visibility

    const fetchTrainees = async () => {
        try {
            const response = await axios.get('/api/trainees');
            setTrainees(response.data);
        } catch (error) {
            console.error('Error fetching trainees:', error);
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
                                    <button
                                        className="btn btn-primary"
                                        onClick={handleAddTrainee} // Show the modal for adding a trainee
                                    >
                                        Add Trainee
                                    </button>
                                </div>
                                <div className="card-body">
                                    {/* Show TraineeForm modal when showModal is true */}
                                    {showModal && (
                                        <TraineeForm
                                            onSubmit={handleTraineeSubmit}
                                            currentTrainee={currentTrainee}
                                            onClose={() => setShowModal(false)} // Close the modal
                                        />
                                    )}

                                    {/* Trainee List */}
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
