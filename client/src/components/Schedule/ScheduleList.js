// // ScheduleList.js
// import React from "react";
// import { useNavigate } from "react-router-dom";

// const ScheduleList = ({ schedules }) => {
//   const navigate = useNavigate();

//   // const handleScheduleClick = (schedule) => {
//   //   navigate(`/enrollments/${schedule._id}`);
//   // };

//   return (
//     <div>
//       <h3>All Schedules</h3>
//       <table>
//         <thead>
//           <tr>
//             <th>Schedule Name</th>
//             <th>Start Date</th>
//             <th>End Date</th>
//             <th>Status</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {schedules.map((schedule) => (
//             <tr key={schedule._id}>
//               {/* <td onClick={() => handleScheduleClick(schedule)}> */}
//               <td>{schedule.schedule_name}</td>
//               <td>{schedule.start_date}</td>
//               <td>{schedule.end_date}</td>
//               <td>{schedule.schedule_status}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default ScheduleList;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa"; // For edit and delete icons

const ScheduleList = () => {
  const [schedules, setSchedules] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [filter, setFilter] = useState(""); // State for filtering schedules

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    try {
      const response = await axios.get("/api/schedules"); // Fetch schedules with populated data
      setSchedules(response.data);
    } catch (error) {
      setErrorMessage("Error fetching schedules");
    }
  };

  const formatTrainerNames = (trainers) => {
    if (!trainers || trainers.length === 0) return "N/A";
    return trainers
      .map((trainer) =>
        `${trainer.first_name?.en || ""} ${trainer.middle_name?.en || ""} ${
          trainer.last_name?.en || ""
        }`.trim()
      )
      .join(", ");
  };

  const formatRoomDetails = (room) => {
    if (
      !room ||
      !room.training_center ||
      !room.building ||
      !room.building.floors
    )
      return "N/A";

    const floor = room.building.floors.find((f) =>
      f.rooms.some((r) => r.roomNumber === room.roomNumber)
    );
    const roomDetail = floor?.rooms.find(
      (r) => r.roomNumber === room.roomNumber
    );

    return `${room.training_center.locationName || "Unknown"} - ${
      room.building.buildingName || "Unknown"
    } - Floor ${floor?.floorNumber || "Unknown"} - Room ${
      roomDetail?.roomNumber || "Unknown"
    }`;
  };

  const handleDelete = async (scheduleId) => {
    try {
      if (window.confirm("Are you sure you want to delete this schedule?")) {
        await axios.delete(`/api/schedules/${scheduleId}`); // Adjust the endpoint as needed
        fetchSchedules(); // Refresh the schedule list after deletion
      }
    } catch (error) {
      console.error("Error deleting schedule:", error);
    }
  };

  return (
    <div className="card-body">
      <h5 className="mb-3">List of Schedules</h5>
      {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}
      <div className="mb-3">
        <input
          type="text"
          className="form-control form-control-sm"
          placeholder="Filter schedules by name"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>
      <table className="table table-bordered table-striped">
        <thead className="bg-primary text-white">
          <tr>
            <th style={{ width: "5%" }}>#</th>
            <th>Schedule Name</th>
            <th>Start Date</th>
            <th>End Date</th>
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
                  <td>{new Date(schedule.start_date).toLocaleDateString()}</td>
                  <td>{new Date(schedule.end_date).toLocaleDateString()}</td>
                  <td>{schedule.role_id?.role_name || "N/A"}</td>
                  <td>{formatTrainerNames(schedule.trainer_id)}</td>
                  <td>{formatRoomDetails(schedule.room_id)}</td>
                  <td>{schedule.training_type}</td>
                  <td>{schedule.schedule_status}</td>
                  <td>
                    <FaEdit
                      className="text-primary me-3"
                      style={{ cursor: "pointer" }}
                      title="Edit Schedule"
                    />
                    <FaTrash
                      className="text-danger"
                      style={{ cursor: "pointer" }}
                      title="Delete Schedule"
                      onClick={() => handleDelete(schedule._id)} // Call delete handler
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
