// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { FaEdit, FaTrash } from "react-icons/fa";
// import UpdateSchedule from "./UpdateSchedule"; // Ensure the path is correct
// import AddSchedule from "./AddSchedule"; // Assuming you have an AddSchedule component

// const ScheduleList = () => {
//   const [schedules, setSchedules] = useState([]);
//   const [trainingCenters, setTrainingCenters] = useState([]);
//   const [currentSchedule, setCurrentSchedule] = useState(null);
//   const [errorMessage, setErrorMessage] = useState("");
//   const [filter, setFilter] = useState("");
//   //const [showAddSchedule, setShowAddSchedule] = useState(false);

//   useEffect(() => {
//     fetchSchedules();
//     fetchTrainingCenters();
//   }, []);

//   // Function to determine schedule status
//   const determineScheduleStatus = (schedule) => {
//     const currentDate = new Date();
//     const startDate = new Date(schedule.start_date_gc);
//     const endDate = new Date(schedule.end_date_gc);

//     if (currentDate < startDate) return "Upcoming";
//     if (currentDate >= startDate && currentDate <= endDate) return "In Progress";
//     else if (startDate && currentDate > endDate) return "Completed";
    

//   };

//     // Fetch schedules from API and update status dynamically
//   const fetchSchedules = async () => {
//     try {
//       const response = await axios.get("/api/schedules");
//       const updatedSchedules = response.data.map((schedule) => ({
//         ...schedule,
//         schedule_status: determineScheduleStatus(schedule), // Dynamically update status
//       }));
//       setSchedules(updatedSchedules);
//     } catch (error) {
//       setErrorMessage("Error fetching schedules");
//     }
//   };

//   // Fetch training centers from API
//   const fetchTrainingCenters = async () => {
//     try {
//       const response = await axios.get("/api/trainingCenters");
//       setTrainingCenters(response.data);
//     } catch (error) {
//       setErrorMessage("Error fetching training centers");
//     }
//   };
//   // Function to update schedule status in database
//   const updateScheduleStatusInDB = async (schedule) => {
//     try {
//       const newStatus = determineScheduleStatus(schedule);
//       await axios.patch(`/api/schedules/${schedule._id}/update-status`, {
//         schedule_status: newStatus,
//       });
//       //console.log(`Schedule ${schedule._id} status updated to ${newStatus}`);

//     } catch (error) {
//       console.error("Error updating schedule status in database:", error);
//     }
//   };
//   // Ensure schedule status is updated in the backend on page load
//   useEffect(() => {
//     schedules.forEach(updateScheduleStatusInDB);
//   }, [schedules]);

//   // Format trainer names
//   const formatTrainerNames = (trainers) => {
//     if (!trainers || trainers.length === 0) return "N/A";
//     return trainers
//       .map((trainer) => {
//         const firstName = trainer.first_name?.en || "Unknown";
//         const middleName = trainer.middle_name?.en || "";
//         const lastName = trainer.last_name?.en || "";
//         return `${firstName} ${middleName} ${lastName}`.trim();
//       })
//       .join(", ");
//   };

//   // Updated `getRoomDetails` function to handle multiple room IDs
//   const getRoomDetails = (roomIds) => {
//     if (!Array.isArray(roomIds) || roomIds.length === 0) {
//       return "No rooms selected";
//     }

//     const roomDetails = roomIds.map((roomId) => {
//       for (const center of trainingCenters) {
//         for (const building of center.buildings) {
//           for (const floor of building.floors) {
//             for (const room of floor.rooms) {
//               if (room._id === roomId) {
//                 return `${center.locationName} - ${
//                   building.buildingName
//                 } - Floor ${floor.floorNumber} - Room ${
//                   room.roomNumber
//                 } (Capacity: ${room.capacity}, Available: ${
//                   room.available ? "Yes" : "No"
//                 })`;
//               }
//             }
//           }
//         }
//       }
//       return `Room ID ${roomId} not found`;
//     });

//     return roomDetails.join("; "); // Combine multiple room details
//   };

//   // Edit schedule
//   const handleEdit = (schedule) => {
//     setCurrentSchedule(schedule);
//   };

//   // Delete schedule
//   const handleDelete = async (scheduleId) => {
//     try {
//       if (window.confirm("Are you sure you want to delete this schedule?")) {
//         // Check if the schedule is occupied
//         const checkResponse = await axios.get(
//           `/api/enrollments/check-schedule/${scheduleId}`
//         );

//         if (checkResponse.status === 200) {
//           // Proceed to delete
//           await axios.delete(`/api/schedules/${scheduleId}`);
//           alert("Schedule deleted successfully.");
//           fetchSchedules();
//         }
//       }
//     } catch (error) {
//       if (error.response && error.response.data.message) {
//         alert(error.response.data.message); // Display the backend message
//       } else {
//         console.error("Error deleting schedule:", error);
//         alert("An error occurred while deleting the schedule.");
//       }
//     }
//   };

//   return (
//     <div className="card-body">
//     {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

//         {/* Display AddSchedule component ALWAYS */}
//       <AddSchedule onAdd={fetchSchedules} />
//           <div className="mb-3">
//         <input
//           type="text"
//           className="form-control form-control-sm"
//           placeholder="Filter schedules by name"
//           value={filter}
//           onChange={(e) => setFilter(e.target.value)}
//         />
//       </div>
//       {currentSchedule && (
//   <UpdateSchedule
//     currentSchedule={currentSchedule}
//     onUpdate={() => {
//       fetchSchedules(); // Refresh the schedule list after an update
//       setCurrentSchedule(null); // Close the update form
//     }}
//     setCurrentSchedule={setCurrentSchedule}
//   />
// )}
//       <h5 className="mb-3">List of Schedules</h5>
//       <table className="table table-bordered table-striped">
//         <thead className="bg-primary text-white">
//           <tr>
//             <th style={{ width: "5%" }}>#</th>
//             <th>Schedule Name</th>
//             <th>Start Date (EC)</th>
//             <th>End Date (EC)</th>
//             <th>Start Date (GC)</th>
//             <th>End Date (GC)</th>
//             <th>Role</th>
//             <th>Trainers</th>
//             <th>Room</th>
//             <th>Training Type</th>
//             <th>Status</th>
//             <th style={{ width: "15%" }}>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {schedules.length === 0 ? (
//             <tr>
//               <td colSpan="10" className="text-center text-muted">
//                 No schedules available.
//               </td>
//             </tr>
//           ) : (
//             schedules
//               .filter((schedule) =>
//                 schedule.schedule_name
//                   .toLowerCase()
//                   .includes(filter.toLowerCase())
//               )
//               .map((schedule, index) => (
//                 <tr key={schedule._id}>
//                   <td>{index + 1}</td>
//                   <td>{schedule.schedule_name}</td>
//                   <td>{schedule.start_date_ec}</td>
//                   <td>{schedule.end_date_ec}</td>
//                   <td>
//                     {new Date(schedule.start_date_gc).toLocaleDateString(
//                       "en-US",
//                       {
//                         month: "2-digit",
//                         day: "2-digit",
//                         year: "numeric",
//                       }
//                     )}
//                   </td>
//                   <td>
//                     {new Date(schedule.end_date_gc).toLocaleDateString(
//                       "en-US",
//                       {
//                         month: "2-digit",
//                         day: "2-digit",
//                         year: "numeric",
//                       }
//                     )}
//                   </td>
//                   <td>{schedule.role_id?.role_name || "N/A"}</td>
//                   <td>{formatTrainerNames(schedule.trainer_id)}</td>
//                   <td>{getRoomDetails(schedule.room_id)}</td>
//                   <td>{schedule.training_type}</td>
//                   <td>{schedule.schedule_status}</td>
//                   <td>
//                     <FaEdit
//                       className="text-primary me-3"
//                       style={{ cursor: "pointer" }}
//                       title="Edit Schedule"
//                       onClick={() => handleEdit(schedule)}
//                     />
//                     <FaTrash
//                       className="text-danger"
//                       style={{ cursor: "pointer" }}
//                       title="Delete Schedule"
//                       onClick={() => handleDelete(schedule._id)}
//                     />
//                   </td>
//                 </tr>
//               ))
//           )}
//         </tbody>
//       </table>
//       </div>
//   );
// };

// export default ScheduleList;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";
import UpdateSchedule from "./UpdateSchedule"; // Ensure the path is correct
import AddSchedule from "./AddSchedule"; // Assuming you have an AddSchedule component

const ScheduleList = () => {
  const [schedules, setSchedules] = useState([]);
  const [trainingCenters, setTrainingCenters] = useState([]);
  const [currentSchedule, setCurrentSchedule] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [filter, setFilter] = useState("");
  //const [showAddSchedule, setShowAddSchedule] = useState(false);

  useEffect(() => {
    fetchSchedules();
    fetchTrainingCenters();
  }, []);

   // Function to determine schedule status
   const determineScheduleStatus = (schedule) => {
    const currentDate = new Date();
    const startDate = new Date(schedule.start_date_gc);
    const endDate = new Date(schedule.end_date_gc);

    if (currentDate < startDate) return "Upcoming";
    if (currentDate >= startDate && currentDate <= endDate) return "In Progress";
    else if (startDate && currentDate > endDate) return "Completed";
    
  };

    // Fetch schedules from API and update status dynamically
  const fetchSchedules = async () => {
    try {
      const response = await axios.get("/api/schedules");
      const updatedSchedules = response.data.map((schedule) => ({
        ...schedule,
        schedule_status: determineScheduleStatus(schedule), // Dynamically update status
      }));
      setSchedules(updatedSchedules);
    } catch (error) {
      setErrorMessage("Error fetching schedules");
    }
  };

  // Fetch training centers from API
  const fetchTrainingCenters = async () => {
    try {
      const response = await axios.get("/api/trainingCenters");
      setTrainingCenters(response.data);
    } catch (error) {
      setErrorMessage("Error fetching training centers");
    }
  };
  // Function to update schedule status in database
  const updateScheduleStatusInDB = async (schedule) => {
    try {
      const newStatus = determineScheduleStatus(schedule);
      await axios.patch(`/api/schedules/${schedule._id}/update-status`, {
        schedule_status: newStatus,
      });
      //console.log(`Schedule ${schedule._id} status updated to ${newStatus}`);

    } catch (error) {
      console.error("Error updating schedule status in database:", error);
    }
  };
   // Ensure schedule status is updated in the backend on page load
   useEffect(() => {
    schedules.forEach(updateScheduleStatusInDB);
  }, [schedules]);


  // Format trainer names
  const formatTrainerNames = (trainers) => {
    if (!trainers || trainers.length === 0) return "N/A";
    return trainers
      .map((trainer) => {
        const firstName = trainer.first_name?.en || "Unknown";
        const middleName = trainer.middle_name?.en || "";
        const lastName = trainer.last_name?.en || "";
        return `${firstName} ${middleName} ${lastName}`.trim();
      })
      .join(", ");
  };

  // Updated `getRoomDetails` function to handle multiple room IDs
  const getRoomDetails = (roomIds) => {
    if (!Array.isArray(roomIds) || roomIds.length === 0) {
      return "No rooms selected";
    }

    const roomDetails = roomIds.map((roomId) => {
      for (const center of trainingCenters) {
        for (const building of center.buildings) {
          for (const floor of building.floors) {
            for (const room of floor.rooms) {
              if (room._id === roomId) {
                return `${center.locationName} - ${building.buildingName} - Floor ${floor.floorNumber} - Room ${room.roomNumber} (Capacity: ${room.capacity}, Available: ${room.available ? "Yes" : "No"})`;
              }
            }
          }
        }
      }
      return `Room ID ${roomId} not found`;
    });

    return roomDetails.join("; "); // Combine multiple room details
  };

  // Edit schedule
  const handleEdit = (schedule) => {
    setCurrentSchedule(schedule);
  };

  // Delete schedule
  const handleDelete = async (scheduleId) => {
    try {
      if (window.confirm("Are you sure you want to delete this schedule?")) {
        // Check if the schedule is occupied
        const checkResponse = await axios.get(`/api/enrollments/check-schedule/${scheduleId}`);
        
        if (checkResponse.status === 200) {
          // Proceed to delete
          await axios.delete(`/api/schedules/${scheduleId}`);
          alert("Schedule deleted successfully.");
          fetchSchedules();
        }
      }
    } catch (error) {
      if (error.response && error.response.data.message) {
        alert(error.response.data.message); // Display the backend message
      } else {
        console.error("Error deleting schedule:", error);
        alert("An error occurred while deleting the schedule.");
      }
    }
  };

  
 
  return (
    <div className="card-body">
    {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

        {/* Display AddSchedule component ALWAYS */}
      <AddSchedule onAdd={fetchSchedules} />
          <div className="mb-3">
        <input
          type="text"
          className="form-control form-control-sm"
          placeholder="Filter schedules by name"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>
      {currentSchedule && (
  <UpdateSchedule
    currentSchedule={currentSchedule}
    onUpdate={() => {
      fetchSchedules(); // Refresh the schedule list after an update
      setCurrentSchedule(null); // Close the update form
    }}
    setCurrentSchedule={setCurrentSchedule}
  />
)}
      <h5 className="mb-3">List of Schedules</h5>
      <table className="table table-bordered table-striped">
        <thead className="bg-primary text-white">
          <tr>
            <th style={{ width: "5%" }}>#</th>
            <th>Schedule Name</th>
            <th>Start Date (EC)</th>
            <th>End Date (EC)</th>
            <th>Start Date (GC)</th>
            <th>End Date (GC)</th>
            <th>Role</th>
            <th>Trainers</th>
            <th>Room</th>
            <th>Training Type</th>
            <th>Status</th>
            <th style={{ width: "15%" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {schedules.length === 0 ? (
            <tr>
              <td colSpan="10" className="text-center text-muted">
                No schedules available.
              </td>
            </tr>
          ) : (
            schedules
              .filter((schedule) =>
                schedule.schedule_name
                  .toLowerCase()
                  .includes(filter.toLowerCase())
              )
              .map((schedule, index) => (
                <tr key={schedule._id}>
                  <td>{index + 1}</td>
                  <td>{schedule.schedule_name}</td>
                  <td>{schedule.start_date_ec}</td>
                  <td>{schedule.end_date_ec}</td>
                  <td>{new Date(schedule.start_date_gc).toLocaleDateString('en-US', {
                    month: "2-digit",
                    day: "2-digit",
                    year: "numeric",
                  })}</td>
                  <td>{new Date(schedule.end_date_gc).toLocaleDateString('en-US', {
                    month: "2-digit",
                    day: "2-digit",
                    year: "numeric",
                  })}</td>
                  <td>{schedule.role_id?.role_name || "N/A"}</td>
                  <td>{formatTrainerNames(schedule.trainer_id)}</td>
                  <td>{getRoomDetails(schedule.room_id)}</td>
                  <td>{schedule.training_type}</td>
                  <td>{schedule.schedule_status}</td>
                  <td>
                    <FaEdit
                      className="text-primary me-3"
                      style={{ cursor: "pointer" }}
                      title="Edit Schedule"
                      onClick={() => handleEdit(schedule)}
                    />
                    <FaTrash
                      className="text-danger"
                      style={{ cursor: "pointer" }}
                      title="Delete Schedule"
                      onClick={() => handleDelete(schedule._id)}
                    />
                  </td>
                </tr>
              ))
          )}
        </tbody>
      </table>

  
    </div>
  );
};

export default ScheduleList;

