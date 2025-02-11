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
      setFilteredRooms(extractedRooms); // Default to all rooms initially
    } catch {
      setErrorMessage("Error fetching rooms.");
    }
  };
  const fetchSchedules = async () => {
    try {
      const response = await axios.get("/api/schedules");
      return response.data; // Use backend data directly
    } catch (error) {
      setErrorMessage("Error fetching schedules");
      return [];
    }
  };

  const fetchScheduleDetails = async (scheduleId) => {
    try {
      const response = await axios.get(`/api/schedules/${scheduleId}`);
      const fetchedSchedule = response.data;

      // Ensure dates are formatted for display
      const formattedStartDate = new Date(fetchedSchedule.start_date).toISOString().split("T")[0];
      const formattedEndDate = new Date(fetchedSchedule.end_date).toISOString().split("T")[0];
    
      // Calculate the schedule status dynamically
    const today = new Date();
    let status = "Upcoming";
    if (new Date(fetchedSchedule.end_date) < today) {
      status = "Completed";
    } else if (new Date(fetchedSchedule.start_date) <= today && new Date(fetchedSchedule.end_date) >= today) {
      status = "In Progress";
    }
      setScheduleData({
        schedule_name: fetchedSchedule.schedule_name || "",
        role_id: fetchedSchedule.role_id?._id || "",
        start_date: formattedStartDate || "",
        end_date: formattedEndDate || "",
        trainer_id: fetchedSchedule.trainer_id?.map((t) => t._id) || [],
        room_id: fetchedSchedule.room_id || [],
        training_type: fetchedSchedule.training_type || "",
        schedule_status: status, 
        // Update schedule status dynamically

      });
    } catch (error) {
      setErrorMessage("Error fetching schedule details before update.");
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

  // const filterRooms = async (start_date, end_date) => {
  //   try {
  //     const response = await axios.get("/api/schedules/available-rooms", {
  //       params: { start_date, end_date, schedule_id: currentSchedule._id },
  //     });
  //     setFilteredRooms(response.data);
  //   } catch {
  //     setErrorMessage("Error filtering rooms.");
  //   }
  // };
  // const filterRooms = async (start_date, end_date) => {
  //   // Ensure valid dates are passed
  //   if (!start_date || !end_date) {
  //     setErrorMessage("Start date and end date are required to filter rooms.");
  //     return;
  //   }
  
  //   try {
  //     // Call the backend API with query parameters
  //     const response = await axios.get("/api/schedules/available-rooms", {
  //       params: {
  //         start_date,
  //         end_date,
  //         schedule_id: currentSchedule?._id, // Include schedule_id for edit scenarios
  //       },
  //     });
  
  //     // Update the state with the filtered rooms
  //     setFilteredRooms(response.data);
  //     console.log("Filtered rooms fetched successfully:", response.data);
  //   } catch (error) {
  //     // Log the error for debugging
  //     console.error("Error filtering rooms:", error.response?.data || error.message);
  
  //     // Provide a user-friendly error message
  //     setErrorMessage(error.response?.data?.error || "Error filtering rooms. Please try again.");
  //   }
  // };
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
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedData = { ...scheduleData, [name]: value };
    setScheduleData(updatedData);
  
    if (name === "start_date" || name === "end_date") {
      filterRooms(updatedData.start_date, updatedData.end_date);
    }
  };
  
  const handleMultiSelectChange = (e, field) => {
    const selectedOptions = Array.from(e.target.selectedOptions).map((opt) => opt.value);
    setScheduleData((prev) => ({ ...prev, [field]: selectedOptions
    })); };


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
  

    const handleSubmit = async (e) => {
      e.preventDefault();
      setErrorMessage("");
    
      try {
        // Ensure start_date and end_date are present in the submission
        if (!scheduleData.start_date || !scheduleData.end_date) {
          setErrorMessage("Start date and End date are required.");
          return;
        }
    
        // Validate dates
        if (new Date(scheduleData.end_date) < new Date(scheduleData.start_date)) {
          setErrorMessage("End date cannot be earlier than Start date.");
          return;
        }
    
        if (!scheduleData.room_id || scheduleData.room_id.length === 0) {
          setErrorMessage("At least one room must be selected.");
          return;
        }
    
// **Trainer Conflict Check**
const response = await axios.get("/api/schedules", {
  params: { start_date: scheduleData.start_date, end_date: scheduleData.end_date },
});

const conflictingSchedules = response.data.filter(schedule =>
  schedule._id !== currentSchedule._id && // Exclude the current schedule being updated
  schedule.trainer_id.some(trainer => scheduleData.trainer_id.includes(trainer))
);

if (conflictingSchedules.length > 0) {
  const conflictingTrainerNames = conflictingSchedules.flatMap(schedule =>
    schedule.trainer_id.filter(trainer => scheduleData.trainer_id.includes(trainer)).map(trainer => trainer.first_name.en)
  );

  setErrorMessage(`Warning: The following trainers are already assigned in the selected date range: ${conflictingTrainerNames.join(", ")}.`);
  return;
}

        // Prepare data for submission
        const { schedule_name, ...dataToSubmit } = scheduleData; // Exclude schedule_name if not editable
    
        // Send the PATCH request
        await axios.patch(`/api/schedules/${currentSchedule._id}`, dataToSubmit);

         // Re-fetch updated schedule details to reflect latest status
        fetchScheduleDetails(currentSchedule._id);

    
        // Callback to refresh the parent component and clear the form
        onUpdate();
        setCurrentSchedule(null);
      } catch (error) {
        console.error("Error updating schedule:", error.response?.data || error.message);
        setErrorMessage(error.response?.data?.error || "The selected room is already reserved during the specified date range.777");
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
  
