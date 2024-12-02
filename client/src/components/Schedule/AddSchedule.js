// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const AddSchedule = ({ onAdd }) => {
//   const [scheduleData, setScheduleData] = useState({
//     schedule_name: "",
//     start_date: "",
//     end_date: "",
//     role_id: "",
//     trainer_ids: [],
//     room_id: "",
//     training_type: "New",
//     schedule_status: "Upcoming",
//   });

//   const [roles, setRoles] = useState([]);
//   const [trainers, setTrainers] = useState([]);
//   const [rooms, setRooms] = useState([]);
//   const [errorMessage, setErrorMessage] = useState("");

//   useEffect(() => {
//     fetchRoles();
//     fetchTrainers();
//     fetchRooms();
//   }, []);

//   const fetchRoles = async () => {
//     try {
//       const response = await axios.get("/api/roles");
//       setRoles(response.data);
//     } catch (error) {
//       setErrorMessage("Error fetching roles");
//     }
//   };

//   const fetchTrainers = async () => {
//     try {
//       const response = await axios.get("/api/trainers");
//       setTrainers(response.data);
//     } catch (error) {
//       setErrorMessage("Error fetching trainers");
//     }
//   };

//   const fetchRooms = async () => {
//     try {
//       const response = await axios.get("/api/trainingCenters");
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

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setScheduleData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleMultiSelectChange = (e) => {
//     const { options } = e.target;
//     const selectedValues = Array.from(options)
//       .filter((option) => option.selected)
//       .map((option) => option.value);
//     setScheduleData((prev) => ({ ...prev, trainer_ids: selectedValues }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const response = await axios.post("/api/schedules", scheduleData);
//       onAdd();
//       setScheduleData({
//         schedule_name: "",
//         start_date: "",
//         end_date: "",
//         role_id: "",
//         trainer_ids: [],
//         room_id: "",
//         training_type: "New",
//         schedule_status: "Upcoming",
//       });
//     } catch (error) {
//       setErrorMessage("Error creating schedule");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="p-3">
//       <h5 className="mb-4">Add Schedule</h5>
//       {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

//       <div className="row">
//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="schedule_name">Schedule Name</label>
//           <input
//             type="text"
//             id="schedule_name"
//             name="schedule_name"
//             className="form-control"
//             placeholder="Enter Schedule Name"
//             value={scheduleData.schedule_name}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="role_id">Role</label>
//           <select
//             id="role_id"
//             name="role_id"
//             className="form-control"
//             value={scheduleData.role_id}
//             onChange={handleChange}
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
//       </div>

//       <div className="row">
//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="start_date">Start Date</label>
//           <input
//             type="date"
//             id="start_date"
//             name="start_date"
//             className="form-control"
//             value={scheduleData.start_date}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="end_date">End Date</label>
//           <input
//             type="date"
//             id="end_date"
//             name="end_date"
//             className="form-control"
//             value={scheduleData.end_date}
//             onChange={handleChange}
//             required
//           />
//         </div>
//       </div>

//       <div className="row">
//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="trainer_ids">Trainers</label>
//           <select
//             id="trainer_ids"
//             name="trainer_ids"
//             className="form-control"
//             multiple
//             value={scheduleData.trainer_ids}
//             onChange={handleMultiSelectChange}
//             required
//           >
//             {trainers.map((trainer) => (
//               <option key={trainer._id} value={trainer._id}>
//                 {trainer.first_name.en}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="room_id">Room</label>
//           <select
//             id="room_id"
//             name="room_id"
//             className="form-control"
//             value={scheduleData.room_id}
//             onChange={handleChange}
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
//       </div>

//       <div className="row">
//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="training_type">Training Type</label>
//           <select
//             id="training_type"
//             name="training_type"
//             className="form-control"
//             value={scheduleData.training_type}
//             onChange={handleChange}
//           >
//             <option value="New">New</option>
//             <option value="Refreshment">Refreshment</option>
//           </select>
//         </div>
//       </div>

//       <button type="submit" className="btn btn-primary">
//         Add Schedule
//       </button>
//     </form>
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

    if (name === "role_id" || name === "start_date") {
      updateScheduleName(
        name === "role_id" ? value : scheduleData.role_id,
        name === "start_date" ? value : scheduleData.start_date
      );
    }
  };

  const updateScheduleName = (roleId, startDate) => {
    const selectedRole = roles.find((role) => role._id === roleId);
    if (selectedRole && startDate) {
      const startDateObj = new Date(startDate);
      const month = startDateObj.toLocaleString("default", { month: "short" });
      const year = startDateObj.getFullYear();
      const generatedName = `${selectedRole.role_name} - ${month} ${year}`;
      setScheduleData((prev) => ({ ...prev, schedule_name: generatedName }));
    }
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
      await axios.post("/api/schedules", scheduleData);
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
            value={scheduleData.schedule_name}
            disabled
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
