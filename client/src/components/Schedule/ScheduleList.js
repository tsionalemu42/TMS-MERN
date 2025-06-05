// import React, { useEffect, useState, useRef } from "react";
// import axios from "axios";
// import { FaEdit, FaTrash } from "react-icons/fa";
// import { Modal, Button } from "react-bootstrap";
// import UpdateSchedule from "./UpdateSchedule"; // Ensure the path is correct
// import AddSchedule from "./AddSchedule"; // Assuming you have an AddSchedule component

// const ScheduleList = () => {
//   const [schedules, setSchedules] = useState([]);
//   const [trainingCenters, setTrainingCenters] = useState([]);
//   const [currentSchedule, setCurrentSchedule] = useState(null);
//   const [errorMessage, setErrorMessage] = useState("");
//   const [filter, setFilter] = useState("");
//   const updateFormRef = useRef(null); // Create a ref to track the update form
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 10;


//   // Modal states for delete confirmation
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [showSuccess, setShowSuccess] = useState(false);
//   const [deleteScheduleId, setDeleteScheduleId] = useState(null);
//   const [isDeleting, setIsDeleting] = useState(false);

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
//     if (currentDate >= startDate && currentDate <= endDate)
//       return "In Progress";
//     else if (startDate && currentDate > endDate) return "Completed";
//   };

//   // Fetch schedules from API and update status dynamically
  
//   const fetchSchedules = async () => {
//   try {
//     const response = await axios.get("/api/schedules");
//     const updatedSchedules = response.data
//       .map((schedule) => ({
//         ...schedule,
//         schedule_status: determineScheduleStatus(schedule),
//       }))
//       .sort((a, b) => new Date(b.start_date_gc) - new Date(a.start_date_gc)); // Sort by date descending

//     setSchedules(updatedSchedules);
//   } catch (error) {
//     setErrorMessage("Error fetching schedules");
//   }
// };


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
//                 // return `${center.locationName} - ${building.buildingName} - Floor ${floor.floorNumber} - Room ${room.roomNumber} (Capacity: ${room.capacity}, Available: ${room.available ? "Yes" : "No"})`;
//                 return `${center.locationName} - ${building.buildingName} - Room ${room.roomNumber} - Capacity: ${room.capacity}`;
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
//     // Scroll to the update form when clicking Edit
//     setTimeout(() => {
//       updateFormRef.current?.scrollIntoView({ behavior: "smooth" });
//     }, 100);
//   };

//   // Open delete confirmation modal
//   const handleDeleteClick = (scheduleId) => {
//     setDeleteScheduleId(scheduleId);
//     setShowConfirm(true);
//   };

//   // Confirm and perform the delete operation
//   const confirmDelete = async () => {
//     if (!deleteScheduleId) return;
//     setIsDeleting(true);

//     try {
//       const checkResponse = await axios.get(
//         `/api/enrollments/check-schedule/${deleteScheduleId}`
//       );

//       if (checkResponse.status === 200) {
//         await axios.delete(`/api/schedules/${deleteScheduleId}`);
//         // alert("Schedule deleted successfully.");
//         setShowSuccess(true);
//         fetchSchedules();
//       }
//     } catch (error) {
//       if (error.response && error.response.data.message) {
//         alert(error.response.data.message);
//       } else {
//         console.error("Error deleting schedule:", error);
//         alert("An error occurred while deleting the schedule.");
//       }
//     } finally {
//       setIsDeleting(false);
//       setShowConfirm(false);
//       setDeleteScheduleId(null);
//     }
//   };
// const filteredSchedules = schedules.filter((schedule) => {
//   const values = [
//     schedule.schedule_name,
//     schedule.role_id?.role_name.en,
//     formatTrainerNames(schedule.trainer_id),
//     getRoomDetails(schedule.room_id),
//     schedule.training_type,
//     schedule.schedule_status,
//   ]
//     .join(" ")
//     .toLowerCase();

//   return values.includes(filter.toLowerCase());
// });

// const totalPages = Math.ceil(filteredSchedules.length / itemsPerPage);
// const startIndex = (currentPage - 1) * itemsPerPage;
// const paginatedSchedules = filteredSchedules.slice(startIndex, startIndex + itemsPerPage);


//   return (
//   <div className="card-body">
//     {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

//     {/* Display AddSchedule component ALWAYS */}
//     <AddSchedule onAdd={fetchSchedules} />

//     {/* Update Form - Scroll Target */}
//     {currentSchedule && (
//       <div ref={updateFormRef}>
//         <UpdateSchedule
//           currentSchedule={currentSchedule}
//           onUpdate={() => {
//             fetchSchedules();
//             setCurrentSchedule(null);
//           }}
//           setCurrentSchedule={setCurrentSchedule}
//         />
//       </div>
//     )}

//     <h5 className="mb-3">List of Schedules</h5>
//     <div className="mb-3">
//       <input
//         type="text"
//         className="form-control form-control-sm"
//         placeholder="Filter schedules"
//         value={filter}
//         onChange={(e) => {
//           setCurrentPage(1); // Reset to first page on filter
//           setFilter(e.target.value);
//         }}
//       />
//     </div>

//     <table className="table table-bordered table-striped">
//       <thead className="bg-primary text-white">
//         <tr>
//           <th style={{ width: "3%" }}>#</th>
//           <th>Schedule Name</th>
//           <th style={{ width: "19%" }}>Training Date</th>
//           <th>Role</th>
//           <th>Trainers</th>
//           <th>Available Rooms</th>
//           <th>Training Type</th>
//           <th>Status</th>
//           <th style={{ width: "5%" }}>Actions</th>
//         </tr>
//       </thead>
//       <tbody>
//         {filteredSchedules.length === 0 ? (
//           <tr>
//             <td colSpan="10" className="text-center text-muted">
//               No schedules available.
//             </td>
//           </tr>
//         ) : (
//           filteredSchedules
//             .sort(
//               (a, b) => new Date(b.createdAt || b.start_date_gc) - new Date(a.createdAt || a.start_date_gc)
//             )
//             .slice(
//               (currentPage - 1) * itemsPerPage,
//               currentPage * itemsPerPage
//             )
//             .map((schedule, index) => (
//               <tr key={schedule._id}>
//                 <td>
//                   {(currentPage - 1) * itemsPerPage + index + 1}
//                 </td>
//                 <td>{schedule.schedule_name}</td>
//                 <td>
//                   {schedule.start_date_ec}-{schedule.end_date_ec}
//                 </td>
//                 <td>{schedule.role_id?.role_name.en || "N/A"}</td>
//                 <td>{formatTrainerNames(schedule.trainer_id)}</td>
//                 <td>{getRoomDetails(schedule.room_id)}</td>
//                 <td>{schedule.training_type}</td>
//                 <td>{schedule.schedule_status}</td>
//                 <td>
//                   <FaEdit
//                     className={`me-3 ${
//                       schedule.schedule_status === "Completed"
//                         ? "text-muted"
//                         : "text-primary"
//                     }`}
//                     style={{
//                       cursor:
//                         schedule.schedule_status === "Completed"
//                           ? "not-allowed"
//                           : "pointer",
//                     }}
//                     title="Edit Schedule"
//                     onClick={() =>
//                       schedule.schedule_status !== "Completed" &&
//                       handleEdit(schedule)
//                     }
//                   />
//                   <FaTrash
//                     className="text-danger"
//                     style={{ cursor: "pointer" }}
//                     title="Delete Schedule"
//                     onClick={() => handleDeleteClick(schedule._id)}
//                   />
//                 </td>
//               </tr>
//             ))
//         )}
//       </tbody>
//     </table>

//     {/* Pagination Controls */}
//     <div className="d-flex justify-content-between align-items-center mt-3">
//       <div className="text-muted">
//         Showing page {currentPage} of{" "}
//         {Math.ceil(filteredSchedules.length / itemsPerPage)}
//       </div>
//       <div>
//         <Button
//           variant="outline-primary"
//           size="sm"
//           className="me-2"
//           onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
//           disabled={currentPage === 1}
//         >
//           &larr; Previous
//         </Button>
//         <Button
//           variant="outline-primary"
//           size="sm"
//           onClick={() =>
//             setCurrentPage((prev) =>
//               prev < Math.ceil(filteredSchedules.length / itemsPerPage)
//                 ? prev + 1
//                 : prev
//             )
//           }
//           disabled={
//             currentPage ===
//             Math.ceil(filteredSchedules.length / itemsPerPage)
//           }
//         >
//           Next &rarr;
//         </Button>
//       </div>
//     </div>

//     {/* Delete Confirmation Modal */}
//     <Modal show={showConfirm} onHide={() => setShowConfirm(false)} centered>
//       <Modal.Header closeButton>
//         <Modal.Title>Confirm Deletion</Modal.Title>
//       </Modal.Header>
//       <Modal.Body>Are you sure you want to delete this schedule?</Modal.Body>
//       <Modal.Footer>
//         <Button variant="secondary" onClick={() => setShowConfirm(false)}>
//           Cancel
//         </Button>
//         <Button
//           variant="danger"
//           onClick={confirmDelete}
//           disabled={isDeleting}
//         >
//           {isDeleting ? "Deleting..." : "Confirm"}
//         </Button>
//       </Modal.Footer>
//     </Modal>

//     <Modal show={showSuccess} onHide={() => setShowSuccess(false)} centered>
//       <Modal.Header closeButton>
//         <Modal.Title>Success</Modal.Title>
//       </Modal.Header>
//       <Modal.Body>Schedule deleted successfully!</Modal.Body>
//     </Modal>
//   </div>
// );

// };

// export default ScheduleList;

import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";
import { Modal, Button } from "react-bootstrap";
import UpdateSchedule from "./UpdateSchedule"; // Ensure the path is correct
import AddSchedule from "./AddSchedule"; // Assuming you have an AddSchedule component

const ScheduleList = () => {
  const [schedules, setSchedules] = useState([]);
  const [trainingCenters, setTrainingCenters] = useState([]);
  const [currentSchedule, setCurrentSchedule] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [filter, setFilter] = useState("");
  const updateFormRef = useRef(null); // Create a ref to track the update form
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;


  // Modal states for delete confirmation
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [deleteScheduleId, setDeleteScheduleId] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchSchedules();
    fetchTrainingCenters();
  }, []);


  // Fetch schedules from API and update status dynamically
const determineScheduleStatus = async (schedule) => {
  const currentDate = new Date();
  const startDate = new Date(schedule.start_date_gc);
  const endDate = new Date(schedule.end_date_gc);

  try {
    const res = await axios.get(`/api/enrollments/by-schedule/${schedule._id}`);
   // console.log("Enrollment data:", res.data);
    const hasValidEnrollment = res.data.some((enrollment) => {
      return (
        enrollment.requests &&
        enrollment.requests.some((req) =>
          req.trainees.some((t) =>
            t.status === "Enrolled" || t.status === "Completed"
          )
        )
      );
    });

    if (hasValidEnrollment) {
      if (currentDate < startDate) return "Upcoming";
      if (currentDate >= startDate && currentDate <= endDate) return "In Progress";
      if (currentDate > endDate) return "Completed";
    } else {
      if (currentDate < startDate) return "Upcoming";
      if (currentDate >= startDate && currentDate <= endDate) return "Unassigned";
      if (currentDate > endDate) return "Unassigned"; // Completed without enrollment = Unassigned
    }

    return "Upcoming"; // fallback

  } catch (error) {
    console.error(`Error checking enrollment for schedule ${schedule._id}:`, error);
    return "Unassigned"; // fallback on error
  }
};




const fetchSchedules = async () => {
  try {
    const response = await axios.get("/api/schedules");

  setSchedules(
  response.data.sort(
    (a, b) => new Date(b.start_date_gc) - new Date(a.start_date_gc)
  )
);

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
  // const updateScheduleStatusInDB = async (schedule) => {
  //   try {
  //     const newStatus = determineScheduleStatus(schedule);
  //     await axios.patch(`/api/schedules/${schedule._id}/update-status`, {
  //       schedule_status: newStatus,
  //     });
  //     //console.log(`Schedule ${schedule._id} status updated to ${newStatus}`);
  //   } catch (error) {
  //     console.error("Error updating schedule status in database:", error);
  //   }
  // };
  // Ensure schedule status is updated in the backend on page load
  // useEffect(() => {
  //   schedules.forEach(updateScheduleStatusInDB);
  // }, [schedules]);


  const updateScheduleStatusInDB = async (schedule) => {
  try {
    const newStatus = await determineScheduleStatus(schedule); // <-- ADD `await` here
    await axios.patch(`/api/schedules/${schedule._id}/update-status`, {
      schedule_status: newStatus,
    });
  } catch (error) {
    console.error("Error updating schedule status in database:", error);
  }
};
useEffect(() => {
  const updateAllStatuses = async () => {
    await Promise.all(schedules.map(updateScheduleStatusInDB));
    fetchSchedules(); // <-- Refetch to ensure updated statuses are shown
  };

  if (schedules.length > 0) {
    updateAllStatuses();
  }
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
                // return `${center.locationName} - ${building.buildingName} - Floor ${floor.floorNumber} - Room ${room.roomNumber} (Capacity: ${room.capacity}, Available: ${room.available ? "Yes" : "No"})`;
                return `${center.locationName} - ${building.buildingName} - Room ${room.roomNumber} - Capacity: ${room.capacity}`;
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
    // Scroll to the update form when clicking Edit
    setTimeout(() => {
      updateFormRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  // Open delete confirmation modal
  const handleDeleteClick = (scheduleId) => {
    setDeleteScheduleId(scheduleId);
    setShowConfirm(true);
  };

  // Confirm and perform the delete operation
  const confirmDelete = async () => {
    if (!deleteScheduleId) return;
    setIsDeleting(true);

    try {
      const checkResponse = await axios.get(
        `/api/enrollments/check-schedule/${deleteScheduleId}`
      );

      if (checkResponse.status === 200) {
        await axios.delete(`/api/schedules/${deleteScheduleId}`);
        // alert("Schedule deleted successfully.");
        setShowSuccess(true);
        fetchSchedules();
      }
    } catch (error) {
      if (error.response && error.response.data.message) {
        alert(error.response.data.message);
      } else {
        console.error("Error deleting schedule:", error);
        alert("An error occurred while deleting the schedule.");
      }
    } finally {
      setIsDeleting(false);
      setShowConfirm(false);
      setDeleteScheduleId(null);
    }
  };
const filteredSchedules = schedules.filter((schedule) => {
  const values = [
    schedule.schedule_name,
    schedule.role_id?.role_name.en,
    formatTrainerNames(schedule.trainer_id),
    getRoomDetails(schedule.room_id),
    schedule.training_type,
    schedule.schedule_status,
  ]
    .join(" ")
    .toLowerCase();

  return values.includes(filter.toLowerCase());
});

const totalPages = Math.ceil(filteredSchedules.length / itemsPerPage);
const startIndex = (currentPage - 1) * itemsPerPage;
const paginatedSchedules = filteredSchedules.slice(startIndex, startIndex + itemsPerPage);


  return (
  <div className="card-body">
    {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

    {/* Display AddSchedule component ALWAYS */}
    <AddSchedule onAdd={fetchSchedules} />

    {/* Update Form - Scroll Target */}
    {currentSchedule && (
      <div ref={updateFormRef}>
        <UpdateSchedule
          currentSchedule={currentSchedule}
          onUpdate={() => {
            fetchSchedules();
            setCurrentSchedule(null);
          }}
          setCurrentSchedule={setCurrentSchedule}
        />
      </div>
    )}

    <h5 className="mb-3">List of Schedules</h5>
    <div className="mb-3">
      <input
        type="text"
        className="form-control form-control-sm"
        placeholder="Filter schedules"
        value={filter}
        onChange={(e) => {
          setCurrentPage(1); // Reset to first page on filter
          setFilter(e.target.value);
        }}
      />
    </div>

    <table className="table table-bordered table-striped">
      <thead className="bg-primary text-white">
        <tr>
          <th style={{ width: "3%" }}>#</th>
          <th>Schedule Name</th>
          <th style={{ width: "19%" }}>Training Date</th>
          <th>Role</th>
          <th>Trainers</th>
          <th>Available Rooms</th>
          <th>Training Type</th>
          <th>Status</th>
          <th style={{ width: "5%" }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {filteredSchedules.length === 0 ? (
          <tr>
            <td colSpan="10" className="text-center text-muted">
              No schedules available.
            </td>
          </tr>
        ) : (
          filteredSchedules
            .sort(
              (a, b) => new Date(b.createdAt || b.start_date_gc) - new Date(a.createdAt || a.start_date_gc)
            )
            .slice(
              (currentPage - 1) * itemsPerPage,
              currentPage * itemsPerPage
            )
            .map((schedule, index) => (
              <tr key={schedule._id}>
                <td>
                  {(currentPage - 1) * itemsPerPage + index + 1}
                </td>
                <td>{schedule.schedule_name}</td>
                <td>
                  {schedule.start_date_ec}-{schedule.end_date_ec}
                </td>
                <td>{schedule.role_id?.role_name.en || "N/A"}</td>
                <td>{formatTrainerNames(schedule.trainer_id)}</td>
                <td>{getRoomDetails(schedule.room_id)}</td>
                <td>{schedule.training_type}</td>
                <td>{schedule.schedule_status}</td>
                <td>
                  <FaEdit
                    className={`me-3 ${
                      schedule.schedule_status === "Completed"
                        ? "text-muted"
                        : "text-primary"
                    }`}
                    style={{
                      cursor:
                        schedule.schedule_status === "Completed"
                          ? "not-allowed"
                          : "pointer",
                    }}
                    title="Edit Schedule"
                    onClick={() =>
                      schedule.schedule_status !== "Completed" &&
                      handleEdit(schedule)
                    }
                  />
                  <FaTrash
                    className="text-danger"
                    style={{ cursor: "pointer" }}
                    title="Delete Schedule"
                    onClick={() => handleDeleteClick(schedule._id)}
                  />
                </td>
              </tr>
            ))
        )}
      </tbody>
    </table>

    {/* Pagination Controls */}
    <div className="d-flex justify-content-between align-items-center mt-3">
      <div className="text-muted">
        Showing page {currentPage} of{" "}
        {Math.ceil(filteredSchedules.length / itemsPerPage)}
      </div>
      <div>
        <Button
          variant="outline-primary"
          size="sm"
          className="me-2"
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          &larr; Previous
        </Button>
        <Button
          variant="outline-primary"
          size="sm"
          onClick={() =>
            setCurrentPage((prev) =>
              prev < Math.ceil(filteredSchedules.length / itemsPerPage)
                ? prev + 1
                : prev
            )
          }
          disabled={
            currentPage ===
            Math.ceil(filteredSchedules.length / itemsPerPage)
          }
        >
          Next &rarr;
        </Button>
      </div>
    </div>

    {/* Delete Confirmation Modal */}
    <Modal show={showConfirm} onHide={() => setShowConfirm(false)} centered>
      <Modal.Header closeButton>
        <Modal.Title>Confirm Deletion</Modal.Title>
      </Modal.Header>
      <Modal.Body>Are you sure you want to delete this schedule?</Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={() => setShowConfirm(false)}>
          Cancel
        </Button>
        <Button
          variant="danger"
          onClick={confirmDelete}
          disabled={isDeleting}
        >
          {isDeleting ? "Deleting..." : "Confirm"}
        </Button>
      </Modal.Footer>
    </Modal>

    <Modal show={showSuccess} onHide={() => setShowSuccess(false)} centered>
      <Modal.Header closeButton>
        <Modal.Title>Success</Modal.Title>
      </Modal.Header>
      <Modal.Body>Schedule deleted successfully!</Modal.Body>
    </Modal>
  </div>
);

};

export default ScheduleList;
