// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const AddSchedule = ({ onAdd }) => {
//   const [scheduleName, setScheduleName] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [roleId, setRoleId] = useState("");
//   const [trainerIds, setTrainerIds] = useState([]);
//   const [roomId, setRoomId] = useState("");
//   const [trainingType, setTrainingType] = useState("New");
//   const [scheduleStatus, setScheduleStatus] = useState("Upcoming");
//   const [roles, setRoles] = useState([]);
//   const [trainers, setTrainers] = useState([]);
//   const [rooms, setRooms] = useState([]);
//   const [errorMessage, setErrorMessage] = useState("");

//   useEffect(() => {
//     // Fetch roles, trainers, and rooms for the dropdowns
//     fetchRoles();
//     fetchTrainers();
//     fetchRooms();
//   }, []);

//   const fetchRoles = async () => {
//     try {
//       const response = await axios.get("/api/roles"); // Assuming roles API endpoint
//       setRoles(response.data);
//     } catch (error) {
//       setErrorMessage("Error fetching roles");
//     }
//   };

//   const fetchTrainers = async () => {
//     try {
//       const response = await axios.get("/api/trainers"); // Assuming trainers API endpoint
//       setTrainers(response.data);
//     } catch (error) {
//       setErrorMessage("Error fetching trainers");
//     }
//   };

//   const fetchRooms = async () => {
//     try {
//       const response = await axios.get("/api/trainingCenters"); // Assuming rooms are part of training centers API endpoint
//       const roomsData = extractRooms(response.data);
//       setRooms(roomsData);
//     } catch (error) {
//       setErrorMessage("Error fetching rooms");
//     }
//   };

//   const extractRooms = (trainingCenters) => {
//     let rooms = [];
//     trainingCenters.forEach((center) => {
//       center.buildings.forEach((building) => {
//         building.floors.forEach((floor) => {
//           floor.rooms.forEach((room) => {
//             rooms.push({
//               _id: room._id,
//               locationName: center.locationName,
//               buildingName: building.buildingName,
//               floorNumber: floor.floorNumber,
//               roomNumber: room.roomNumber,
//               capacity: room.capacity,
//               available: room.available,
//             });
//           });
//         });
//       });
//     });
//     return rooms;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // Calculate the schedule status based on current date, start date, and end date
//     const currentDate = new Date();
//     let calculatedScheduleStatus = "Upcoming"; // Default status is Upcoming

//     if (currentDate > new Date(startDate) && currentDate < new Date(endDate)) {
//       calculatedScheduleStatus = "In Progress"; // If the current date is between start and end date
//     } else if (currentDate > new Date(endDate)) {
//       calculatedScheduleStatus = "Completed"; // If the current date is after the end date
//     }

//     const newSchedule = {
//       schedule_name: scheduleName,
//       start_date: startDate,
//       end_date: endDate,
//       role_id: roleId,
//       trainer_id: trainerIds,
//       room_id: roomId,
//       training_type: trainingType,
//       schedule_status: calculatedScheduleStatus, // Use the calculated schedule status
//     };

//     try {
//       const response = await axios.post("/api/schedules", newSchedule);
//       onAdd(); // Refresh the list of schedules
//       // Reset form fields
//       setScheduleName("");
//       setStartDate("");
//       setEndDate("");
//       setRoleId("");
//       setTrainerIds([]);
//       setRoomId("");
//       setTrainingType("New");
//       setScheduleStatus("Upcoming");
//     } catch (error) {
//       setErrorMessage("Error creating schedule");
//     }
//   };

//   return (
//     <div>
//       <h2>Add Schedule</h2>
//       {errorMessage && <div className="error">{errorMessage}</div>}
//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Schedule Name</label>
//           <input
//             type="text"
//             value={scheduleName}
//             onChange={(e) => setScheduleName(e.target.value)}
//             required
//           />
//         </div>

//         <div>
//           <label>Start Date</label>
//           <input
//             type="date"
//             value={startDate}
//             onChange={(e) => setStartDate(e.target.value)}
//             required
//           />
//         </div>

//         <div>
//           <label>End Date</label>
//           <input
//             type="date"
//             value={endDate}
//             onChange={(e) => setEndDate(e.target.value)}
//             required
//           />
//         </div>

//         <div>
//           <label>Role</label>
//           <select
//             value={roleId}
//             onChange={(e) => setRoleId(e.target.value)}
//             required
//           >
//             <option value="">Select Role</option>
//             {roles.map((role) => (
//               <option key={role._id} value={role._id}>
//                 {role.role_name}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div>
//           <label>Trainers</label>
//           <select
//             multiple
//             value={trainerIds}
//             onChange={(e) =>
//               setTrainerIds(
//                 [...e.target.selectedOptions].map((option) => option.value)
//               )
//             }
//             required
//           >
//             {trainers.map((trainer) => (
//               <option key={trainer._id} value={trainer._id}>
//                 {trainer.first_name.en}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div>
//           <label>Room</label>
//           <select
//             value={roomId}
//             onChange={(e) => setRoomId(e.target.value)}
//             required
//           >
//             <option value="">Select Room</option>
//             {rooms.map((room) => (
//               <option key={room._id} value={room._id}>
//                 {`${room.locationName} - ${room.buildingName} - Floor ${
//                   room.floorNumber
//                 } - Room ${room.roomNumber} (Capacity: ${
//                   room.capacity
//                 }, Available: ${room.available ? "Yes" : "No"})`}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div>
//           <label>Training Type</label>
//           <select
//             value={trainingType}
//             onChange={(e) => setTrainingType(e.target.value)}
//           >
//             <option value="New">New</option>
//             <option value="Refreshment">Refreshment</option>
//           </select>
//         </div>

//         <div>
//           <label>Schedule Status</label>
//           {/* Schedule Status is now automatically set by logic */}
//           <select
//             value={scheduleStatus}
//             onChange={(e) => setScheduleStatus(e.target.value)}
//             disabled
//           >
//             <option value="Upcoming">Upcoming</option>
//             <option value="In Progress">In Progress</option>
//             <option value="Completed">Completed</option>
//           </select>
//         </div>

//         <button type="submit">Create Schedule</button>
//       </form>
//     </div>
//   );
// };

// export default AddSchedule;

import React, { useState, useEffect } from "react";
import axios from "axios";

const AddSchedule = ({ onAdd }) => {
  const [scheduleData, setScheduleData] = useState({
    schedule_name: "",
    start_date: "",
    end_date: "",
    role_id: "",
    trainer_ids: [],
    room_id: "",
    training_type: "New",
    schedule_status: "Upcoming",
  });

  const [roles, setRoles] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    fetchRoles();
    fetchTrainers();
    fetchRooms();
  }, []);

  const fetchRoles = async () => {
    try {
      const response = await axios.get("/api/roles");
      setRoles(response.data);
    } catch (error) {
      setErrorMessage("Error fetching roles");
    }
  };

  const fetchTrainers = async () => {
    try {
      const response = await axios.get("/api/trainers");
      setTrainers(response.data);
    } catch (error) {
      setErrorMessage("Error fetching trainers");
    }
  };

  const fetchRooms = async () => {
    try {
      const response = await axios.get("/api/trainingCenters");
      const roomsData = extractRooms(response.data);
      setRooms(roomsData);
    } catch (error) {
      setErrorMessage("Error fetching rooms");
    }
  };

  const extractRooms = (trainingCenters) => {
    let rooms = [];
    trainingCenters.forEach((center) => {
      center.buildings.forEach((building) => {
        building.floors.forEach((floor) => {
          floor.rooms.forEach((room) => {
            rooms.push({
              _id: room._id,
              locationName: center.locationName,
              buildingName: building.buildingName,
              floorNumber: floor.floorNumber,
              roomNumber: room.roomNumber,
              capacity: room.capacity,
              available: room.available,
            });
          });
        });
      });
    });
    return rooms;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setScheduleData((prev) => ({ ...prev, [name]: value }));
  };

  const handleMultiSelectChange = (e) => {
    const { options } = e.target;
    const selectedValues = Array.from(options)
      .filter((option) => option.selected)
      .map((option) => option.value);
    setScheduleData((prev) => ({ ...prev, trainer_ids: selectedValues }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("/api/schedules", scheduleData);
      onAdd();
      setScheduleData({
        schedule_name: "",
        start_date: "",
        end_date: "",
        role_id: "",
        trainer_ids: [],
        room_id: "",
        training_type: "New",
        schedule_status: "Upcoming",
      });
    } catch (error) {
      setErrorMessage("Error creating schedule");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-3">
      <h5 className="mb-4">Add Schedule</h5>
      {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

      <div className="row">
        <div className="col-md-6 form-group mb-3">
          <label htmlFor="schedule_name">Schedule Name</label>
          <input
            type="text"
            id="schedule_name"
            name="schedule_name"
            className="form-control"
            placeholder="Enter Schedule Name"
            value={scheduleData.schedule_name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-6 form-group mb-3">
          <label htmlFor="role_id">Role</label>
          <select
            id="role_id"
            name="role_id"
            className="form-control"
            value={scheduleData.role_id}
            onChange={handleChange}
            required
          >
            <option value="">Select Role</option>
            {roles.map((role) => (
              <option key={role._id} value={role._id}>
                {role.role_name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 form-group mb-3">
          <label htmlFor="start_date">Start Date</label>
          <input
            type="date"
            id="start_date"
            name="start_date"
            className="form-control"
            value={scheduleData.start_date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-6 form-group mb-3">
          <label htmlFor="end_date">End Date</label>
          <input
            type="date"
            id="end_date"
            name="end_date"
            className="form-control"
            value={scheduleData.end_date}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 form-group mb-3">
          <label htmlFor="trainer_ids">Trainers</label>
          <select
            id="trainer_ids"
            name="trainer_ids"
            className="form-control"
            multiple
            value={scheduleData.trainer_ids}
            onChange={handleMultiSelectChange}
            required
          >
            {trainers.map((trainer) => (
              <option key={trainer._id} value={trainer._id}>
                {trainer.first_name.en}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-6 form-group mb-3">
          <label htmlFor="room_id">Room</label>
          <select
            id="room_id"
            name="room_id"
            className="form-control"
            value={scheduleData.room_id}
            onChange={handleChange}
            required
          >
            <option value="">Select Room</option>
            {rooms.map((room) => (
              <option key={room._id} value={room._id}>
                {`${room.locationName} - ${room.buildingName} - Floor ${
                  room.floorNumber
                } - Room ${room.roomNumber} (Capacity: ${
                  room.capacity
                }, Available: ${room.available ? "Yes" : "No"})`}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 form-group mb-3">
          <label htmlFor="training_type">Training Type</label>
          <select
            id="training_type"
            name="training_type"
            className="form-control"
            value={scheduleData.training_type}
            onChange={handleChange}
          >
            <option value="New">New</option>
            <option value="Refreshment">Refreshment</option>
          </select>
        </div>
      </div>

      <button type="submit" className="btn btn-primary">
        Add Schedule
      </button>
    </form>
  );
};

export default AddSchedule;
