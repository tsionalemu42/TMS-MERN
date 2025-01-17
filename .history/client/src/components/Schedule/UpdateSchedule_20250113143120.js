// // components/Schedule/UpdateSchedule.js

//it is not update the room
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// const UpdateSchedule = ({ currentSchedule, onUpdate, setCurrentSchedule }) => {
//   const [scheduleData, setScheduleData] = useState({
//     schedule_name: "",
//     role_id: "",
//     start_date: "",
//     end_date: "",
//     trainer_id: [],
//     room_id: [],
//     training_type: "",
//   });
//   const [roles, setRoles] = useState([]);
//   const [trainers, setTrainers] = useState([]);
//   const [rooms, setRooms] = useState([]);
//   const [filteredRooms, setFilteredRooms] = useState([]);

//   const [errorMessage, setErrorMessage] = useState("");

//   const trainingTypes = ["New", "Refreshment"];

//   useEffect(() => {
//     fetchRoles();
//     fetchTrainers();
//     fetchRooms();

//     if (currentSchedule?._id) {
//       fetchScheduleDetails(currentSchedule._id);
//     }
//   }, [currentSchedule]);
  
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
  
//   // const fetchRooms = async () => {
//   //    try {
//   //     const response = await axios.get("/api/trainingCenters");
//   //    const roomsData = extractRooms(response.data);
//   //     setRooms(roomsData);
//   //  } catch (error) {
//   //     setErrorMessage("Error fetching rooms");
//   //    }
//   // };
//     const fetchRooms = async () => {
//     try {
//       const response = await axios.get("/api/trainingCenters");
//       const extractedRooms = extractRooms(response.data);
//       setRooms(extractedRooms);
//       setFilteredRooms(extractedRooms); // Default to all rooms initially
//     } catch {
//       setErrorMessage("Error fetching rooms");
//     }
//   };
  

//   const fetchScheduleDetails = async (scheduleId) => {
//     try {
//       const response = await axios.get(`/api/schedules/${scheduleId}`);
//       const fetchedSchedule = response.data;

//       // Ensure dates are formatted for display
//       const formattedStartDate = new Date(fetchedSchedule.start_date).toISOString().split("T")[0];
//       const formattedEndDate = new Date(fetchedSchedule.end_date).toISOString().split("T")[0];

//       setScheduleData({
//         schedule_name: fetchedSchedule.schedule_name || "",
//         role_id: fetchedSchedule.role_id?._id || "",
//         start_date: formattedStartDate || "",
//         end_date: formattedEndDate || "",
//         trainer_id: fetchedSchedule.trainer_id?.map((t) => t._id) || [],
//         room_id: fetchedSchedule.room_id || [],
//         training_type: fetchedSchedule.training_type || "",
//       });
//     } catch (error) {
//       setErrorMessage("Error fetching schedule details before update.");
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
//     const filterRooms = async (start_date, end_date, selectedRooms = []) => {
//     if (!start_date || !end_date) {
//       setFilteredRooms(rooms); // Show all rooms if dates are not selected
//       return;
//     }

//     try {
//       // Get all occupied rooms in the selected date range
//       const response = await axios.get("/api/schedules", {
//         params: { start_date, end_date },
//       });

//       const occupiedRoomIds = response.data
//         .filter((schedule) => schedule.room_id)
//         .flatMap((schedule) => schedule.room_id);

//       // Filter rooms based on availability and occupation status
//       const availableRooms = rooms.filter(
//         (room) =>
//           !occupiedRoomIds.includes(room._id) && room.available && 
//           (selectedRooms.includes(room._id) || !occupiedRoomIds.includes(room._id))
//       );

//       setFilteredRooms(availableRooms);
//     } catch {
//       setErrorMessage("Error filtering rooms");
//     }
//   };
  
// const handleMultiSelectChange = (e, field) => {
//     const { options } = e.target;
//     const selectedValues = Array.from(options)
//       .filter((option) => option.selected)
//       .map((option) => option.value);
//     setScheduleData((prev) => ({ ...prev, [field]: selectedValues }));
//   };


//   const fetchSchedulesForMonth = async (year, month) => {
//     try {
//       const response = axios.get("/api/schedules/nextNumber");//await axios.get(`/api/schedules?year=${year}&month=${month}`);
//       const batchNumber = response.data.nextNumber;
//       return {batchNumber};
//     } catch (error) {
//       setErrorMessage("Error fetching schedules for the month");
//       return 0;
//     }
//   };
  
//   const handleChange = async (e) => {
//     const { name, value } = e.target;
//     setErrorMessage("");
  
//     setScheduleData((prev) => ({ ...prev, [name]: value }));
  
//     if (name === "start_date" || name === "end_date") {
//       if (name === "start_date" && new Date(value) < new Date()) {
//         setErrorMessage("Start date cannot be in the past.");
//         return;
//       }
  
//       if (
//         scheduleData.start_date &&
//         scheduleData.end_date &&
//         new Date(scheduleData.end_date) < new Date(scheduleData.start_date)
//       ) {
//         setErrorMessage("End date cannot be earlier than the start date.");
//         return;
//       }
  
//       if (scheduleData.start_date && scheduleData.end_date) {
//         fetchRooms();
//         fetchTrainers();
//       }
//     }
//   };
  

// const handleSubmit = async (e) => {
//   e.preventDefault();
//   setErrorMessage("");

//   if (!scheduleData.start_date || !scheduleData.end_date) {
//     setErrorMessage("Start date and End date are required.");
//     return;
//   }

//   if (new Date(scheduleData.end_date) < new Date(scheduleData.start_date)) {
//     setErrorMessage("End date cannot be earlier than Start date.");
//     return;
//   }

//   try {
//     // Exclude schedule_name in the submission
//     const { schedule_name, ...dataToSubmit } = scheduleData;
//     await axios.patch(`/api/schedules/${currentSchedule._id}`, dataToSubmit);

//     onUpdate();
//     setCurrentSchedule(null);
//   } catch (error) {
//     setErrorMessage("Error updating schedule");
//   }
// };


//   return (
//     <form onSubmit={handleSubmit} className="p-3">
//       <h5 className="mb-4">Update Schedule</h5>
//       {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

//       <div className="row">
//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="schedule_name">Schedule Name</label>
//           <input
//             type="text"
//             id="schedule_name"
//             name="schedule_name"
//             className="form-control"
//             value={scheduleData.schedule_name}
//             disabled
         

//           />
//         </div>
//               <div className="col-md-6 form-group mb-3">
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
//           <label htmlFor="trainer_id">Trainers</label>
//           <select
//             id="trainer_id"
//             name="trainer_id"
//             className="form-control"
//             multiple
//             value={scheduleData.trainer_id}
//             onChange={(e) => handleMultiSelectChange(e, "trainer_id")}
//           >
//             {trainers.map((trainer) => (
//               <option key={trainer._id} value={trainer._id}>
//                 {trainer.first_name.en}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="room_id">Rooms</label>
//           <select
//             id="room_id"
//             name="room_id"
//             className="form-control"
//             multiple
//             value={scheduleData.room_id}
//             onChange={(e) => handleMultiSelectChange(e, "room_id")}
//           >
//             {rooms.map((room) => (
//               <option key={room._id} value={room._id}>
//                 {`${room.locationName} - ${room.buildingName} - Floor ${room.floorNumber} - Room ${room.roomNumber} (Capacity: ${room.capacity}, Available: ${room.available ? "Yes" : "No"})`}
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
//             required
//           >
//             <option value="">Select Training Type</option>
//             {trainingTypes.map((type) => (
//               <option key={type} value={type}>
//                 {type}
//               </option>
//             ))}
//           </select>
//         </div>
//       </div>

//       <button type="submit" className="btn btn-primary">
//         Update Schedule
//       </button>
//     </form>
//   );
// };

// export default UpdateSchedule;

// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const UpdateSchedule = ({ currentSchedule, onUpdate, setCurrentSchedule }) => {
//   const [scheduleData, setScheduleData] = useState({
//     schedule_name: "",
//     role_id: "",
//     start_date: "",
//     end_date: "",
//     trainer_id: [],
//     room_id: [],
//     training_type: "",
//   });
//   const [roles, setRoles] = useState([]);
//   const [trainers, setTrainers] = useState([]);
//   const [rooms, setRooms] = useState([]);
//   const [filteredRooms, setFilteredRooms] = useState([]);
//   const [errorMessage, setErrorMessage] = useState("");

//   const trainingTypes = ["New", "Refreshment"];




  
//   useEffect(() => {
//     fetchRoles();
//     fetchTrainers();
//     fetchRooms();
//     if (currentSchedule?._id) {
//       fetchScheduleDetails(currentSchedule._id);
//     }
//   }, [currentSchedule]);

//   const fetchRoles = async () => {
//     try {
//       const response = await axios.get("/api/roles");
//       setRoles(response.data);
//     } catch {
//       setErrorMessage("Error fetching roles.");
//     }
//   };

//   const fetchTrainers = async () => {
//     try {
//       const response = await axios.get("/api/trainers");
//       setTrainers(response.data);
//     } catch {
//       setErrorMessage("Error fetching trainers.");
//     }
//   };

//   const fetchRooms = async () => {
//     try {
//       const response = await axios.get("/api/trainingCenters");
//       const extractedRooms = extractRooms(response.data);
//       setRooms(extractedRooms);
//       setFilteredRooms(extractedRooms); // Default to all rooms initially
//     } catch {
//       setErrorMessage("Error fetching rooms.");
//     }
//   };

//   // const fetchScheduleDetails = async (scheduleId) => {
//   //   try {
//   //     const response = await axios.get(`/api/schedules/${scheduleId}`);
//   //     const fetchedSchedule = response.data;

//   //     setScheduleData({
//   //       ...fetchedSchedule,
//   //       start_date: new Date(fetchedSchedule.start_date).toISOString().split("T")[0],
//   //       end_date: new Date(fetchedSchedule.end_date).toISOString().split("T")[0],
//   //     });
//   //   } catch {
//   //     setErrorMessage("Error fetching schedule details.");
//   //   }
//   // };

//   const fetchScheduleDetails = async (scheduleId) => {
//     try {
//       const response = await axios.get(`/api/schedules/${scheduleId}`);
//       const fetchedSchedule = response.data;

//       // Ensure dates are formatted for display
//       const formattedStartDate = new Date(fetchedSchedule.start_date).toISOString().split("T")[0];
//       const formattedEndDate = new Date(fetchedSchedule.end_date).toISOString().split("T")[0];

//       setScheduleData({
//         schedule_name: fetchedSchedule.schedule_name || "",
//         role_id: fetchedSchedule.role_id?._id || "",
//         start_date: formattedStartDate || "",
//         end_date: formattedEndDate || "",
//         trainer_id: fetchedSchedule.trainer_id?.map((t) => t._id) || [],
//         room_id: fetchedSchedule.room_id || [],
//         training_type: fetchedSchedule.training_type || "",
//       });
//     } catch (error) {
//       setErrorMessage("Error fetching schedule details before update.");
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

//   const filterRooms = async (start_date, end_date) => {
//     try {
//       const response = await axios.get("/api/schedules/available-rooms", {
//         params: { start_date, end_date, schedule_id: currentSchedule._id },
//       });
//       setFilteredRooms(response.data);
//     } catch {
//       setErrorMessage("Error filtering rooms.");
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setScheduleData((prev) => ({ ...prev, [name]: value }));

//     if (name === "start_date" || name === "end_date") {
//       filterRooms(scheduleData.start_date, scheduleData.end_date);
//     }
//   };

//   const handleMultiSelectChange = (e, field) => {
//     const selectedOptions = Array.from(e.target.selectedOptions).map((opt) => opt.value);
//     setScheduleData((prev) => ({ ...prev, [field]: selectedOptions
//     })); };

//     // const handleSubmit = async (e) => { e.preventDefault(); setErrorMessage("");
//     //   if (new Date(scheduleData.end_date) < new Date(scheduleData.start_date)) {
//     //     setErrorMessage("End date cannot be earlier than Start date.");
//     //     return;
//     //   }
      
//     //   try {
//     //     const { schedule_name, ...dataToSubmit } = scheduleData; // Exclude schedule_name
//     //     await axios.patch(`/api/schedules/${currentSchedule._id}`, dataToSubmit);
//     //     onUpdate();
//     //     setCurrentSchedule(null);
//     //   } catch {
//     //     setErrorMessage("Error updating schedule.");
//     //   }
//     // };
//     const handleSubmit = async (e) => {
//       e.preventDefault();
//       setErrorMessage("");
    
//       if (new Date(scheduleData.end_date) < new Date(scheduleData.start_date)) {
//         setErrorMessage("End date cannot be earlier than Start date.");
//         return;
//       }
    
//       if (scheduleData.room_id.length === 0) {
//         setErrorMessage("At least one room must be selected.");
//         return;
//       }
    
//       try {
//         const { schedule_name, ...dataToSubmit } = scheduleData; // Exclude schedule_name
//         await axios.patch(`/api/schedules/${currentSchedule._id}`, dataToSubmit);
//         onUpdate();
//         setCurrentSchedule(null);
//       } catch (error) {
//         console.error("Error updating schedule:", error.response?.data || error.message);
//         setErrorMessage(error.response?.data?.error || "Error updating schedule.");
//       }
//     };
//     return (
//       <form onSubmit={handleSubmit} className="p-3">
//         <h5 className="mb-4">Update Schedule</h5>
//         {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}
  
//         {/* Schedule Name */}
//         <div className="row">
//           <div className="col-md-6 form-group mb-3">
//             <label htmlFor="schedule_name">Schedule Name</label>
//             <input
//               type="text"
//               id="schedule_name"
//               name="schedule_name"
//               className="form-control"
//               value={scheduleData.schedule_name}
//               disabled
//             />
//           </div>
  
//           {/* Role Selection */}
//           <div className="col-md-6 form-group mb-3">
//             <label htmlFor="role_id">Role</label>
//             <select
//               id="role_id"
//               name="role_id"
//               className="form-control"
//               value={scheduleData.role_id}
//               onChange={handleChange}
//               required
//             >
//               <option value="">Select Role</option>
//               {roles.map((role) => (
//                 <option key={role._id} value={role._id}>
//                   {role.role_name}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>
  
//         {/* Start Date and End Date */}
//         <div className="row">
//           <div className="col-md-6 form-group mb-3">
//             <label htmlFor="start_date">Start Date</label>
//             <input
//               type="date"
//               id="start_date"
//               name="start_date"
//               className="form-control"
//               value={scheduleData.start_date}
//               onChange={handleChange}
//               required
//             />
//           </div>
  
//           <div className="col-md-6 form-group mb-3">
//             <label htmlFor="end_date">End Date</label>
//             <input
//               type="date"
//               id="end_date"
//               name="end_date"
//               className="form-control"
//               value={scheduleData.end_date}
//               onChange={handleChange}
//               required
//             />
//           </div>
//         </div>
  
//         {/* Trainer Selection */}
//         <div className="row">
//           <div className="col-md-6 form-group mb-3">
//             <label htmlFor="trainer_id">Trainers</label>
//             <select
//               id="trainer_id"
//               name="trainer_id"
//               className="form-control"
//               multiple
//               value={scheduleData.trainer_id}
//               onChange={(e) => handleMultiSelectChange(e, "trainer_id")}
//             >
//               {trainers.map((trainer) => (
//                 <option key={trainer._id} value={trainer._id}>
//                   {trainer.first_name.en}
//                 </option>
//               ))}
//             </select>
//           </div>
  
//           {/* Room Selection */}
//           <div className="col-md-6 form-group mb-3">
//             <label htmlFor="room_id">Rooms</label>
//             <select
//               id="room_id"
//               name="room_id"
//               className="form-control"
//               multiple
//               value={scheduleData.room_id}
//               onChange={(e) => handleMultiSelectChange(e, "room_id")}
//             >
//               {filteredRooms.map((room) => (
//                 <option key={room._id} value={room._id}>
//                   {`${room.locationName} - ${room.buildingName} - Floor ${room.floorNumber} - Room ${room.roomNumber} (Capacity: ${room.capacity}, Available: ${room.available ? "Yes" : "No"})`}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>
  
//         {/* Training Type */}
//         <div className="row">
//           <div className="col-md-6 form-group mb-3">
//             <label htmlFor="training_type">Training Type</label>
//             <select
//               id="training_type"
//               name="training_type"
//               className="form-control"
//               value={scheduleData.training_type}
//               onChange={handleChange}
//               required
//             >
//               <option value="">Select Training Type</option>
//               {trainingTypes.map((type) => (
//                 <option key={type} value={type}>
//                   {type}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>
  
//         <button type="submit" className="btn btn-primary">
//           Update Schedule
//         </button>
//       </form>
//     );
//   };
  
//   export default UpdateSchedule;
  
  
  import React, { useState, useEffect } from "react";
import axios from "axios";

const UpdateSchedule = ({ currentSchedule, onUpdate, setCurrentSchedule }) => {
  const [scheduleData, setScheduleData] = useState({
    schedule_name: "",
    role_id: "",
    start_date: "",
    end_date: "",
    trainer_id: [],
    room_id: [],
    training_type: "",
  });
  const [roles, setRoles] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  const trainingTypes = ["New", "Refreshment"];

  useEffect(() => {
    fetchRoles();
    fetchTrainers();
    fetchRooms();
    if (currentSchedule?._id) {
      fetchScheduleDetails(currentSchedule._id);
    }
  }, [currentSchedule]);

  const fetchRoles = async () => {
    try {
      const response = await axios.get("/api/roles");
      setRoles(response.data);
    } catch {
      setErrorMessage("Error fetching roles.");
    }
  };

  const fetchTrainers = async () => {
    try {
      const response = await axios.get("/api/trainers");
      setTrainers(response.data);
    } catch {
      setErrorMessage("Error fetching trainers.");
    }
  };

  const fetchRooms = async () => {
    try {
      const response = await axios.get("/api/trainingCenters");
      const extractedRooms = extractRooms(response.data);
      setRooms(extractedRooms);
      setFilteredRooms(extractedRooms);
    } catch {
      setErrorMessage("Error fetching rooms.");
    }
  };

  const fetchScheduleDetails = async (scheduleId) => {
    try {
      const response = await axios.get(`/api/schedules/${scheduleId}`);
      const fetchedSchedule = response.data;

      const formattedStartDate = new Date(fetchedSchedule.start_date).toISOString().split("T")[0];
      const formattedEndDate = new Date(fetchedSchedule.end_date).toISOString().split("T")[0];

      setScheduleData({
        schedule_name: fetchedSchedule.schedule_name || "",
        role_id: fetchedSchedule.role_id?._id || "",
        start_date: formattedStartDate || "",
        end_date: formattedEndDate || "",
        trainer_id: fetchedSchedule.trainer_id?.map((t) => t._id) || [],
        room_id: fetchedSchedule.room_id || [],
        training_type: fetchedSchedule.training_type || "",
      });
    } catch (error) {
      setErrorMessage("Error fetching schedule details.");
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

  const filterRooms = async (start_date, end_date) => {
    try {
      const response = await axios.get("/api/schedules/available-rooms", {
        params: { start_date, end_date, schedule_id: currentSchedule._id },
      });
      setFilteredRooms(response.data);
    } catch {
      setErrorMessage("Error filtering rooms.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setScheduleData((prev) => ({ ...prev, [name]: value }));

    if (name === "start_date" || name === "end_date") {
      filterRooms(scheduleData.start_date, scheduleData.end_date);
    }
  };

  const handleMultiSelectChange = (e, field) => {
    const selectedOptions = Array.from(e.target.selectedOptions).map((opt) => opt.value);
    setScheduleData((prev) => ({ ...prev, [field]: selectedOptions }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (new Date(scheduleData.end_date) < new Date(scheduleData.start_date)) {
      setErrorMessage("End date cannot be earlier than Start date.");
      return;
    }

    if (scheduleData.room_id.length === 0) {
      setErrorMessage("At least one room must be selected.");
      return;
    }

    try {
      const { schedule_name, ...dataToSubmit } = scheduleData;
      const response = await axios.patch(`/api/schedules/${currentSchedule._id}`, dataToSubmit);

      onUpdate(response.data); // Pass the updated schedule back to the parent component
      setCurrentSchedule(null); // Close the modal or clear current schedule
    } catch (error) {
      console.error("Error updating schedule:", error.response?.data || error.message);
      setErrorMessage(error.response?.data?.error || "Error updating schedule.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-3">
      <h5 className="mb-4">Update Schedule</h5>
      {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

      {/* Schedule Name */}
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

        {/* Role Selection */}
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

      {/* Start Date and End Date */}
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

      {/* Trainer Selection */}
      <div className="row">
        <div className="col-md-6 form-group mb-3">
          <label htmlFor="trainer_id">Trainers</label>
          <select
            id="trainer_id"
            name="trainer_id"
            className="form-control"
            multiple
            value={scheduleData.trainer_id}
            onChange={(e) => handleMultiSelectChange(e, "trainer_id")}
          >
            {trainers.map((trainer) => (
              <option key={trainer._id} value={trainer._id}>
                {trainer.first_name.en}
              </option>
            ))}
          </select>
        </div>

        {/* Room Selection */}
        <div className="col-md-6 form-group mb-3">
          <label htmlFor="room_id">Rooms</label>
          <select
            id="room_id"
            name="room_id"
            className="form-control"
            multiple
            value={scheduleData.room_id}
            onChange={(e) => handleMultiSelectChange(e, "room_id")}
          >
            {filteredRooms.map((room) => (
              <option key={room._id} value={room._id}>
                {`${room.locationName} - ${room.buildingName} - Floor ${room.floorNumber} - Room ${room.roomNumber} (Capacity: ${room.capacity}, Available: ${room.available ? "Yes" : "No"})`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Training Type */}
      <div className="row">
        <div className="col-md-6 form-group mb-3">
          <label htmlFor="training_type">Training Type</label>
          <select
            id="training_type"
            name="training_type"
            className="form-control"
            value={scheduleData.training_type}
            onChange={handleChange}
            required
          >
            <option value="">Select Training Type</option>
            {trainingTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" className="btn btn-primary">
        Update Schedule
      </button>
    </form>
  );
};

export default UpdateSchedule;







// filter the room based on the room id only it is not consider the date
// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const UpdateSchedule = ({ currentSchedule, onUpdate, setCurrentSchedule }) => {
//   const [scheduleData, setScheduleData] = useState({
//     schedule_name: "",
//     role_id: "",
//     start_date: "",
//     end_date: "",
//     trainer_id: [],
//     room_id: [],
//     training_type: "",
//   });

//   const [roles, setRoles] = useState([]);
//   const [trainers, setTrainers] = useState([]);
//   const [rooms, setRooms] = useState([]);
//   const [filteredRooms, setFilteredRooms] = useState([]);
//   const [errorMessage, setErrorMessage] = useState("");
//   const trainingTypes = ["New", "Refreshment"];

//   useEffect(() => {
//     fetchRoles();
//     fetchTrainers();
//     fetchRooms();

//     if (currentSchedule?._id) {
//       fetchScheduleDetails(currentSchedule._id);
//     }
//   }, [currentSchedule]);

//   const fetchRoles = async () => {
//     try {
//       const response = await axios.get("/api/roles");
//       setRoles(response.data);
//     } catch {
//       setErrorMessage("Error fetching roles");
//     }
//   };

//   const fetchTrainers = async () => {
//     try {
//       const response = await axios.get("/api/trainers");
//       setTrainers(response.data);
//     } catch {
//       setErrorMessage("Error fetching trainers");
//     }
//   };

//   const fetchRooms = async () => {
//     try {
//       const response = await axios.get("/api/trainingCenters");
//       const extractedRooms = extractRooms(response.data);
//       setRooms(extractedRooms);
//       setFilteredRooms(extractedRooms); // Default to all rooms initially
//     } catch {
//       setErrorMessage("Error fetching rooms");
//     }
//   };

//   const fetchScheduleDetails = async (scheduleId) => {
//     try {
//       const response = await axios.get(`/api/schedules/${scheduleId}`);
//       const schedule = response.data;

//       setScheduleData({
//         schedule_name: schedule.schedule_name || "",
//         role_id: schedule.role_id?._id || "",
//         start_date: new Date(schedule.start_date).toISOString().split("T")[0],
//         end_date: new Date(schedule.end_date).toISOString().split("T")[0],
//         trainer_id: schedule.trainer_id?.map((trainer) => trainer._id) || [],
//         room_id: schedule.room_id || [],
//         training_type: schedule.training_type || "",
//       });

//       filterRooms(schedule.start_date, schedule.end_date, schedule.room_id);
//     } catch {
//       setErrorMessage("Error fetching schedule details.");
//     }
//   };

//   const extractRooms = (trainingCenters) => {
//     let extractedRooms = [];
//     trainingCenters.forEach((center) => {
//       center.buildings.forEach((building) => {
//         building.floors.forEach((floor) => {
//           floor.rooms.forEach((room) => {
//             extractedRooms.push({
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
//     return extractedRooms;
//   };

//   const filterRooms = async (start_date, end_date, selectedRooms = []) => {
//     if (!start_date || !end_date) {
//       setFilteredRooms(rooms); // Show all rooms if dates are not selected
//       return;
//     }

//     try {
//       // Get all occupied rooms in the selected date range
//       const response = await axios.get("/api/schedules", {
//         params: { start_date, end_date },
//       });

//       const occupiedRoomIds = response.data
//         .filter((schedule) => schedule.room_id)
//         .flatMap((schedule) => schedule.room_id);

//       // Filter rooms based on availability and occupation status
//       const availableRooms = rooms.filter(
//         (room) =>
//           !occupiedRoomIds.includes(room._id) && room.available && 
//           (selectedRooms.includes(room._id) || !occupiedRoomIds.includes(room._id))
//       );

//       setFilteredRooms(availableRooms);
//     } catch {
//       setErrorMessage("Error filtering rooms");
//     }
//   };

//   const handleChange = async (event) => {
//     const { name, value } = event.target;

//     setScheduleData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));

//     if (name === "start_date" || name === "end_date") {
//       try {
//         const updatedStartDate = name === "start_date" ? value : scheduleData.start_date;
//         const updatedEndDate = name === "end_date" ? value : scheduleData.end_date;

//         if (updatedStartDate && updatedEndDate) {
//           await filterRooms(updatedStartDate, updatedEndDate, scheduleData.room_id);
//         }
//       } catch (error) {
//         console.error("Error updating available rooms:", error);
//       }
//     }
//   };

//   const handleMultiSelectChange = (e, field) => {
//     const { options } = e.target;
//     const selectedValues = Array.from(options)
//       .filter((option) => option.selected)
//       .map((option) => option.value);
//     setScheduleData((prev) => ({ ...prev, [field]: selectedValues }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!scheduleData.start_date || !scheduleData.end_date) {
//       setErrorMessage("Start date and End date are required.");
//       return;
//     }

//     if (new Date(scheduleData.end_date) < new Date(scheduleData.start_date)) {
//       setErrorMessage("End date cannot be earlier than Start date.");
//       return;
//     }

//     try {
//       await axios.patch(`/api/schedules/${currentSchedule._id}`, scheduleData);
//       onUpdate();
//       setCurrentSchedule(null);
//     } catch {
//       setErrorMessage("Error updating schedule");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="p-3">
//       <h5 className="mb-4">Update Schedule</h5>
//       {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

//       {/* Schedule Name */}
//       <div className="row">
//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="schedule_name">Schedule Name</label>
//           <input
//             type="text"
//             id="schedule_name"
//             name="schedule_name"
//             className="form-control"
//             value={scheduleData.schedule_name}
//             disabled
//           />
//         </div>

//         {/* Role Selection */}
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

//       {/* Start Date and End Date */}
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

//       {/* Trainer Selection */}
//       <div className="row">
//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="trainer_id">Trainers</label>
//           <select
//             id="trainer_id"
//             name="trainer_id"
//             className="form-control"
//             multiple
//             value={scheduleData.trainer_id}
//             onChange={(e) => handleMultiSelectChange(e, "trainer_id")}
//           >
//             {trainers.map((trainer) => (
//               <option key={trainer._id} value={trainer._id}>
//                 {trainer.first_name.en}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Room Selection */}
//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="room_id">Rooms</label>
//           <select
//             id="room_id"
//             name="room_id"
//             className="form-control"
//             multiple
//             value={scheduleData.room_id}
//             onChange={(e) => handleMultiSelectChange(e, "room_id")}
//           >
//             {filteredRooms.map((room) => (
//               <option key={room._id} value={room._id}>
//                 {`${room.locationName} - ${room.buildingName} - Floor ${room.floorNumber} - Room ${room.roomNumber} (Capacity: ${room.capacity}, Available: ${room.available ? "Yes" : "No"})`}
//               </option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* Training Type */}
//       <div className="row">
//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="training_type">Training Type</label>
//           <select
//             id="training_type"
//             name="training_type"
//             className="form-control"
//             value={scheduleData.training_type}
//             onChange={handleChange}
//             required
//           >
//             <option value="">Select Training Type</option>
//             {trainingTypes.map((type) => (
//               <option key={type} value={type}>
//                 {type}
//               </option>
//             ))}
//           </select>
//         </div>
//       </div>

//       <button type="submit" className="btn btn-primary">
//         Update Schedule
//       </button>
//     </form>
//   );
// };

// export default UpdateSchedule;


