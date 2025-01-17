import React, { useState, useEffect } from "react";
import axios from "axios";

const AddSchedule = ({ onAdd }) => {
  const [scheduleData, setScheduleData] = useState({
    schedule_name: "",
    start_date: "",
    end_date: "",
    role_id: "",
    trainer_id: [],
    room_id: [],
    training_type: "New",
    schedule_status: "Upcoming",
  });

  const [roles, setRoles] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [infoMessage, setInfoMessage] = useState(""); // Add state for informational messages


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
      setFilteredRooms(roomsData); // Initially show all rooms
    } catch (error) {
      setErrorMessage("Error fetching rooms");
    }
  };
  const fetchSchedules = async () => {
      try {
        const response = await axios.get("/api/schedules");
        return response.data;
      } catch (error) {
        setErrorMessage("Error fetching schedules");
        return [];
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
  const filterRooms = async () => {
    const { start_date, end_date } = scheduleData;
    if (!start_date || !end_date) {
      setFilteredRooms(rooms); // Show all rooms if dates are not selected
      return;
    }

    try {
      const response = await axios.get("/api/schedules", {
        params: { start_date, end_date },
      });
      const occupiedRoomIds = response.data.flatMap((schedule) => schedule.room_id);

      const availableRooms = rooms.filter(
        (room) => !occupiedRoomIds.includes(room._id)
      );

      setFilteredRooms(availableRooms);
    } catch (error) {
      setErrorMessage("Error filtering rooms");
    }
  };
  
  // const handleAddButtonClick = async () => {
  //   const { role_id, start_date } = scheduleData;
  //   const selectedRole = roles.find((role) => role._id === role_id);
  //   if (!selectedRole || !start_date) {
  //     setErrorMessage("Please select a role and start date before adding a schedule.");
  //     return;
  //   }
  
  //   const startDateObj = new Date(start_date);
  //   const month = String(startDateObj.getMonth() + 1).padStart(2, "0");
  //   const year = startDateObj.getFullYear();
  
  //   try {
  //     // Fetch the next schedule number only when the Add button is clicked
  //     const response = await axios.get("/api/schedules/nextNumber");
  //     const batchNumber = response.data.nextNumber;
  
  //     // Generate the schedule name
  //     const generatedName = `${year}${month}-B${batchNumber}-${selectedRole.role_name}`;
  //     const updatedScheduleData = {
  //       ...scheduleData,
  //       schedule_name: generatedName,
  //     };
  
  //     // Submit the schedule data
  //     await axios.post("/api/schedules", updatedScheduleData);
  //     onAdd();
  //     setScheduleData({
  //       schedule_name: "",
  //       start_date: "",
  //       end_date: "",
  //       role_id: "",
  //       trainer_id: [],
  //       room_id: [],
  //       training_type: "New",
  //       schedule_status: "Upcoming",
  //     });
  //     setErrorMessage("");
  //   } catch (error) {
  //     setErrorMessage("Error adding schedule");
  //     console.error(error);
  //   }
  // };
  
  // const handleAddButtonClick = async () => {
  //   const { role_id, start_date, end_date, trainer_id } = scheduleData;
  //   const selectedRole = roles.find((role) => role._id === role_id);
    
  //   if (!selectedRole || !start_date || !end_date || trainer_id.length === 0) {
  //     setErrorMessage("Please fill in all required fields before adding a schedule.");
  //     return;
  //   }
  
  //   const startDateObj = new Date(start_date);
  //   const month = String(startDateObj.getMonth() + 1).padStart(2, "0");
  //   const year = startDateObj.getFullYear();
  
  //   try {
  //     // Fetch the next schedule number
  //     const response = await axios.get("/api/schedules/nextNumber");
  //     const batchNumber = response.data.nextNumber;
  
  //     // Generate the schedule name
  //     const generatedName = `${year}${month}-B${batchNumber}-${selectedRole.role_name}`;
  //     const updatedScheduleData = {
  //       ...scheduleData,
  //       schedule_name: generatedName,
  //     };
  
  //     // Fetch existing schedules within the selected date range
  //     const schedulesResponse = await axios.get("/api/schedules", {
  //       params: { start_date, end_date },
  //     });
  //     const schedules = schedulesResponse.data;
  
  //     // // Check if any selected trainers are already assigned to other schedules
  //     // const conflictingTrainers = trainer_id.filter((trainer) =>
  //     //   schedules.some((schedule) => {
  //     //     const trainerIsInSchedule = Array.isArray(schedule.trainer_id)
  //     //       ? schedule.trainer_id.includes(trainer)
  //     //       : schedule.trainer_id === trainer;
      
  //     //     const dateRangesOverlap =
  //     //       new Date(schedule.start_date) <= new Date(end_date) &&
  //     //       new Date(schedule.end_date) >= new Date(start_date);
      
  //     //     return trainerIsInSchedule && dateRangesOverlap;
  //     //   })
  //     // );
      
  
  //     // if (conflictingTrainers.length > 0) {
  //     //   const conflictingTrainerNames = trainers
  //     //     .filter((trainer) => conflictingTrainers.includes(trainer._id))
  //     //     .map((trainer) => trainer.first_name.en)
  //     //     .join(", ")
  //     //     setInfoMessage(
  //     //     `Warning: The following trainers are already assigned to another schedule in the selected date range: ${conflictingTrainerNames}. You can still proceed to save.`
  //     //   );
  //     //   console.log("Conflicting Trainer Names:", conflictingTrainerNames.first_name.en);;

  //     //  }
  //     //  //else{
  //     // //   setInfoMessage("");

  //     // // }
  //     const normalizeID = (id) => id.toString();
  //   const conflictingTrainers = trainer_id.filter((trainer) =>
  //     schedules.some((schedule) => {
  //       const trainerIsInSchedule = Array.isArray(schedule.trainer_id)
  //         ? schedule.trainer_id.map(normalizeID).includes(normalizeID(trainer))
  //         : normalizeID(schedule.trainer_id) === normalizeID(trainer);

  //       const dateRangesOverlap =
  //         new Date(schedule.start_date) <= new Date(end_date) &&
  //         new Date(schedule.end_date) >= new Date(start_date);

  //       return trainerIsInSchedule && dateRangesOverlap;
  //     })
  //   );

  //   if (conflictingTrainers.length > 0) {
  //     const conflictingTrainerNames = trainers
  //       .filter((trainer) => conflictingTrainers.includes(trainer._id.toString()))
  //       .map((trainer) => trainer.first_name.en)
  //       .join(", ");

  //     setInfoMessage(
  //       `Warning: The following trainers are already assigned to another schedule in the selected date range: ${conflictingTrainerNames}. You can still proceed to save.`
  //     );
  //   } else {
  //     setInfoMessage(""); // Clear message if no conflicts
  //   }

  //     console.log("Selected Trainer IDs:", trainer_id);
  //     console.log("Schedules in Range:", schedules);
  //     console.log("Conflicting Trainers:", conflictingTrainers);
  //     //console.log("Trainers:", trainers.filter((trainer));
  //     // Submit the schedule data regardless of conflicts
  //     await axios.post("/api/schedules", updatedScheduleData);
  //     onAdd();
  //     setScheduleData({
  //       schedule_name: "",
  //       start_date: "",
  //       end_date: "",
  //       role_id: "",
  //       trainer_id: [],
  //       room_id: [],
  //       training_type: "New",
  //       schedule_status: "Upcoming",
  //     });
  //     setErrorMessage("");
  //   } catch (error) {
  //     setErrorMessage("Error adding schedule");
  //     console.error(error);
  //   }
  // };

  // const handleAddButtonClick = async () => {
  //   const { role_id, start_date, end_date, trainer_id } = scheduleData;
  //   const selectedRole = roles.find((role) => role._id === role_id);
  
  //   if (!selectedRole || !start_date || !end_date || trainer_id.length === 0) {
  //     setErrorMessage("Please fill in all required fields before adding a schedule.");
  //     return;
  //   }
  
  //   const startDateObj = new Date(start_date);
  //   const month = String(startDateObj.getMonth() + 1).padStart(2, "0");
  //   const year = startDateObj.getFullYear();
  
  //   try {
  //     const response = await axios.get("/api/schedules/nextNumber");
  //     const batchNumber = response.data.nextNumber;
  
  //     const generatedName = `${year}${month}-B${batchNumber}-${selectedRole.role_name}`;
  //     const updatedScheduleData = {
  //       ...scheduleData,
  //       schedule_name: generatedName,
  //     };
  
  //     // Submit the schedule data
  //     const result = await axios.post("/api/schedules", updatedScheduleData);
  
  //     if (result.data.conflicting) {
  //       const proceed = window.confirm(
  //         `${result.data.message}\n\nDo you want to proceed with creating this schedule?`
  //       );
  //       if (!proceed) {
  //         setErrorMessage("Please update the trainers and try again.");
  //         return;
  //       }
  //     }
  
  //     onAdd();
  //     setScheduleData({
  //       schedule_name: "",
  //       start_date: "",
  //       end_date: "",
  //       role_id: "",
  //       trainer_id: [],
  //       room_id: [],
  //       training_type: "New",
  //       schedule_status: "Upcoming",
  //     });
  //     setErrorMessage("");
  //   } catch (error) {
  //     setErrorMessage("Error adding schedule");
  //     console.error(error);
  //   }
  // };
  const handleAddButtonClick = async () => {
    const { role_id, start_date, end_date, trainer_id } = scheduleData;
    const selectedRole = roles.find((role) => role._id === role_id);
  
    // Validation for required fields
    if (!selectedRole || !start_date || !end_date || trainer_id.length === 0) {
      setErrorMessage("Please fill in all required fields before adding a schedule.");
      return;
    }
  
    const startDateObj = new Date(start_date);
    const month = String(startDateObj.getMonth() + 1).padStart(2, "0");
    const year = startDateObj.getFullYear();
  
    try {
      // Fetch the next schedule number
      const response = await axios.get("/api/schedules/nextNumber");
      const batchNumber = response.data.nextNumber;
  
      // Generate the schedule name
      const generatedName = `${year}${month}-B${batchNumber}-${selectedRole.role_name}`;
      const updatedScheduleData = {
        ...scheduleData,
        schedule_name: generatedName,
      };
  
      // Fetch existing schedules within the selected date range
      const schedulesResponse = await axios.get("/api/schedules", {
        params: { start_date, end_date },
      });
      const schedules = schedulesResponse.data;
  
      // Check if any selected trainers are already assigned to other schedules
      const conflictingTrainers = trainer_id.filter((trainer) =>
        schedules.some(
          (schedule) =>
            schedule.trainer_id.includes(trainer) &&
            new Date(schedule.start_date) <= new Date(end_date) &&
            new Date(schedule.end_date) >= new Date(start_date)
        )
      );
  
      if (conflictingTrainers.length > 0) {
        const conflictingTrainerNames = trainers
          .filter((trainer) => conflictingTrainers.includes(trainer._id))
          .map((trainer) => trainer.first_name.en)
          .join(", ");
  
        // Show confirmation dialog
        const userConfirmed = window.confirm(
          `The following trainers are already assigned to another schedule in the selected date range: ${conflictingTrainerNames}. Do you want to proceed?`
        );
  
        if (!userConfirmed) {
          // User clicked "Cancel"
          return;
        }
      }
  
      // Proceed to save the schedule if there are no conflicts or user confirms
      await axios.post("/api/schedules", updatedScheduleData);
      onAdd(); // Refresh or update the schedule list
      setScheduleData({
        schedule_name: "",
        start_date: "",
        end_date: "",
        role_id: "",
        trainer_id: [],
        room_id: [],
        training_type: "New",
        schedule_status: "Upcoming",
      });
      setErrorMessage("");
      setInfoMessage("Schedule added successfully!");
    } catch (error) {
      setErrorMessage("Error adding schedule");
      console.error(error);
    }
  };
  
  
  const filterAvailableRooms = (schedules, startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);

    const occupiedRooms = new Set();

    schedules.forEach((schedule) => {
      const scheduleStart = new Date(schedule.start_date);
      const scheduleEnd = new Date(schedule.end_date);

      if (
        (start >= scheduleStart && start <= scheduleEnd) ||
        (end >= scheduleStart && end <= scheduleEnd) ||
        (start <= scheduleStart && end >= scheduleEnd)
      ) {
        schedule.room_id.forEach((roomId) => occupiedRooms.add(roomId));
      }
    });

    return rooms.filter((room) => !occupiedRooms.has(room._id));
  };

    useEffect(() => {
      const fetchAndFilterRooms = async () => {
        try {
          const schedules = await fetchSchedules();
          const filteredRooms = filterAvailableRooms(
            schedules,
            scheduleData.start_date,
            scheduleData.end_date
          );
          setRooms(filteredRooms);
        } catch (error) {
          console.error("Error filtering rooms:", error);
        }
      };
  
      if (scheduleData.start_date && scheduleData.end_date) {
        fetchAndFilterRooms();
      }
    }, [scheduleData.start_date, scheduleData.end_date]);
  
  const handleSubmit = async () => {
    try {
      await axios.post("/api/schedules", scheduleData);
      onAdd();
      setScheduleData({
        schedule_name: "",
        start_date: "",
        end_date: "",
        role_id: "",
        trainer_id: [],
        room_id: [],
        training_type: "New",
        schedule_status: "Upcoming",
      });
    } catch (error) {
      setErrorMessage("Error creating schedule");
    }
  };


 
    const updateScheduleName = async (roleId, startDate) => {
      const selectedRole = roles.find((role) => role._id === roleId);
      if (selectedRole && startDate) {
        const startDateObj = new Date(startDate);
        const month = String(startDateObj.getMonth() + 1).padStart(2, "0");
        const year = startDateObj.getFullYear();
    
        try {
          // Fetch the next schedule number
          const response = await axios.get("/api/schedules/nextNumber");
          const batchNumber = response.data.nextNumber;
    
          // Generate the schedule name
          const generatedName = `${year}${month}-B${batchNumber}-${selectedRole.role_name}`;
          setScheduleData((prev) => ({ ...prev, schedule_name: generatedName }));
        } catch (error) {
          setErrorMessage("Error generating schedule name");
        }
      }
    };
  const handleMultiSelectChange = (e) => {
    const { options } = e.target;
    const selectedValues = Array.from(options)
      .filter((option) => option.selected)
      .map((option) => option.value);
    setScheduleData((prev) => ({ ...prev, trainer_id: selectedValues }));
  };

  const handleRoomToggle = (roomId) => {
    setScheduleData((prev) => {
      const newRoomIds = prev.room_id.includes(roomId)
        ? prev.room_id.filter((id) => id !== roomId)
        : [...prev.room_id, roomId];
      return { ...prev, room_id: newRoomIds };
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setErrorMessage("");
  
    if (name === "start_date") {
      const selectedDate = new Date(value);
      const currentDate = new Date();
      currentDate.setHours(0, 0, 0, 0);
  
      if (selectedDate < currentDate) {
        setErrorMessage("Start date cannot be in the past.");
      }
    }
  
    if (name === "end_date" && scheduleData.start_date) {
      const startDate = new Date(scheduleData.start_date);
      const endDate = new Date(value);
  
      if (endDate < startDate) {
        setErrorMessage("End date cannot be earlier than the start date.");
      }
    }
  
    // Update the schedule data regardless of validation
    setScheduleData((prev) => ({ ...prev, [name]: value }));
  };
  
  return (
    <form className="p-3">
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
          <label htmlFor="trainer_id">Trainers</label>
          <select
            id="trainer_id"
            name="trainer_id"
            className="form-control"
            multiple
            value={scheduleData.trainer_id}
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
          <label>Rooms</label>
          <div
            className="form-control"
            style={{ maxHeight: "200px", overflowY: "auto" }}
          >
            {rooms.map((room) => (
              <div key={room._id} className="form-check">
                <input
                  type="checkbox"
                  id={`room-${room._id}`}
                  className="form-check-input"
                  checked={scheduleData.room_id.includes(room._id)}
                  onChange={() => handleRoomToggle(room._id)}
                />
                <label htmlFor={`room-${room._id}`} className="form-check-label">
                  {`${room.locationName} - ${room.buildingName} - Floor ${room.floorNumber} - Room ${room.roomNumber} (Capacity: ${room.capacity}, Available: ${room.available ? "Yes" : "No"})`}
                </label>
              </div>
            ))}
          </div>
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


      <button type="button" className="btn btn-primary" onClick={handleAddButtonClick}>
        Add Schedule
      </button>
      {infoMessage && <div className="alert alert-info mt-2">{infoMessage}</div>}
    </form>
  );
};

export default AddSchedule;




// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const AddSchedule = ({ onAdd }) => {
//   const [scheduleData, setScheduleData] = useState({
//     schedule_name: "",
//     start_date: "",
//     end_date: "",
//     role_id: "",
//     trainer_id: [],
//     room_id: [],
//     training_type: "New",
//     schedule_status: "Upcoming",
//   });

//   const [roles, setRoles] = useState([]);
//   const [trainers, setTrainers] = useState([]);
//   const [rooms, setRooms] = useState([]);
//   const [filteredRooms, setFilteredRooms] = useState([]);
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
//       const roomsData = extractRooms(response.data);
//       setRooms(roomsData);
//       setFilteredRooms(roomsData); // Initially show all rooms
//     } catch {
//       setErrorMessage("Error fetching rooms");
//     }
//   };

//   const extractRooms = (trainingCenters) => {
//     return trainingCenters.flatMap((center) =>
//       center.buildings.flatMap((building) =>
//         building.floors.flatMap((floor) =>
//           floor.rooms.map((room) => ({
//             _id: room._id,
//             locationName: center.locationName,
//             buildingName: building.buildingName,
//             floorNumber: floor.floorNumber,
//             roomNumber: room.roomNumber,
//             capacity: room.capacity,
//             available: room.available,
//           }))
//         )
//       )
//     );
//   };

//   const handleAddButtonClick = async () => {
//     const { role_id, start_date } = scheduleData;
//     const selectedRole = roles.find((role) => role._id === role_id);
//     if (!selectedRole || !start_date) {
//       setErrorMessage("Please select a role and start date before adding a schedule.");
//       return;
//     }

//     const startDateObj = new Date(start_date);
//     const month = String(startDateObj.getMonth() + 1).padStart(2, "0");
//     const year = startDateObj.getFullYear();

//     try {
//       const response = await axios.get("/api/schedules/nextNumber");
//       const batchNumber = response.data.nextNumber;

//       const generatedName = `${year}${month}-B${batchNumber}-${selectedRole.role_name}`;
//       const updatedScheduleData = { ...scheduleData, schedule_name: generatedName };

//       await axios.post("/api/schedules", updatedScheduleData);
//       onAdd();
//       resetScheduleData();
//     } catch {
//       setErrorMessage("Error adding schedule");
//     }
//   };

//   const resetScheduleData = () => {
//     setScheduleData({
//       schedule_name: "",
//       start_date: "",
//       end_date: "",
//       role_id: "",
//       trainer_id: [],
//       room_id: [],
//       training_type: "New",
//       schedule_status: "Upcoming",
//     });
//   };

//   const handleMultiSelectChange = (e) => {
//     const { options } = e.target;
//     const selectedValues = Array.from(options)
//       .filter((option) => option.selected)
//       .map((option) => option.value);
//     setScheduleData((prev) => ({ ...prev, trainer_id: selectedValues }));
//   };

//   const handleRoomToggle = (roomId) => {
//     setScheduleData((prev) => {
//       const newRoomIds = prev.room_id.includes(roomId)
//         ? prev.room_id.filter((id) => id !== roomId)
//         : [...prev.room_id, roomId];
//       return { ...prev, room_id: newRoomIds };
//     });
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setErrorMessage("");

//     if (name === "start_date") {
//       const selectedDate = new Date(value);
//       const currentDate = new Date();
//       currentDate.setHours(0, 0, 0, 0);

//       if (selectedDate < currentDate) {
//         setErrorMessage("Start date cannot be in the past.");
//       }
//     }

//     if (name === "end_date" && scheduleData.start_date) {
//       const startDate = new Date(scheduleData.start_date);
//       const endDate = new Date(value);

//       if (endDate < startDate) {
//         setErrorMessage("End date cannot be earlier than the start date.");
//       }
//     }

//     setScheduleData((prev) => ({ ...prev, [name]: value }));
//   };

//   return (
//     <form className="p-3">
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
//             value={scheduleData.schedule_name}
//             disabled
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
//           <label htmlFor="trainer_id">Trainers</label>
//           <select
//             id="trainer_id"
//             name="trainer_id"
//             className="form-control"
//             multiple
//             value={scheduleData.trainer_id}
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
//           <label>Rooms</label>
//           <div
//             className="form-control"
//             style={{ maxHeight: "200px", overflowY: "auto" }}
//           >
//             {rooms.map((room) => (
//               <div key={room._id} className="form-check">
//                 <input
//                   type="checkbox"
//                   id={`room-${room._id}`}
//                   className="form-check-input"
//                   checked={scheduleData.room_id.includes(room._id)}
//                   onChange={() => handleRoomToggle(room._id)}
//                 />
//                 <label htmlFor={`room-${room._id}`} className="form-check-label">
//                   {`${room.locationName} - ${room.buildingName} - Floor ${room.floorNumber} - Room ${room.roomNumber} (Capacity: ${room.capacity}, Available: ${room.available ? "Yes" : "No"})`}
//                 </label>
//               </div>
//             ))}
//           </div>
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


//       <button type="button" className="btn btn-primary" onClick={handleAddButtonClick}>
//         Add Schedule
//       </button>
//     </form>
//   );
// };

// export default AddSchedule;
