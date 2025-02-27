import React, { useState, useEffect } from "react";
import axios from "axios";

import EthiopianDatePicker from "../Utils/EthiopianDatePicker";
import { toEthiopian, toGregorian } from "ethiopian-date";

const UpdateSchedule = ({ currentSchedule, onUpdate, setCurrentSchedule }) => {
  const [scheduleData, setScheduleData] = useState({
    schedule_name: "",
    role_id: "",
    start_date_ec: "",
    end_date_ec: "",
    start_date_gc: "",
    end_date_gc: "",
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

      const formattedStartDate = new Date(fetchedSchedule.start_date_gc)
        .toISOString()
        .split("T")[0];
      const formattedEndDate = new Date(fetchedSchedule.end_date_gc)
        .toISOString()
        .split("T")[0];

      // Calculate the schedule status dynamically
      const today = new Date();
      let status = "Upcoming";
      if (new Date(fetchedSchedule.end_date_gc) < today) {
        status = "Completed";
      } else if (
        new Date(fetchedSchedule.start_date_gc) <= today &&
        new Date(fetchedSchedule.end_date_gc) >= today
      ) {
        status = "In Progress";
      }

      setScheduleData({
        schedule_name: fetchedSchedule.schedule_name || "",
        role_id: fetchedSchedule.role_id?._id || "",
        start_date_ec: fetchedSchedule.start_date_ec || "",
        end_date_ec: fetchedSchedule.end_date_ec || "",
        start_date_gc: formattedStartDate || "",
        end_date_gc: formattedEndDate || "",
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

  const filterRooms = async (start_date_gc, end_date_gc) => {
    // Ensure valid dates are passed
    if (!start_date_gc || !end_date_gc) {
      setErrorMessage("Start date and end date are required to filter rooms.");

      //   const filterRooms = async () => {
      //     const { start_date, end_date } = scheduleData;
      //     if (!start_date || !end_date) {
      //       setFilteredRooms(rooms); // Show all rooms if dates are not selected

      return;
    }

    try {
      // Call the backend API with query parameters
      const response = await axios.get("/api/schedules/available-rooms", {
        params: {
          start_date_gc,
          end_date_gc,
          schedule_id: currentSchedule?._id, // Include schedule_id for edit scenarios
        },
      });

      const response_sch = await axios.get("/api/schedules", {
        params: { start_date_gc, end_date_gc },
      });
      const occupiedRoomIds = response_sch.data.flatMap(
        (schedule) => schedule.room_id
      );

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

    if (name === "start_date_gc" || name === "end_date_gc") {
      filterRooms(updatedData.start_date_gc, updatedData.end_date_gc);
    }
  };

  const handleMultiSelectChange = (e, field) => {
    const selectedOptions = Array.from(e.target.selectedOptions).map(
      (opt) => opt.value
    );
    setScheduleData((prev) => ({ ...prev, [field]: selectedOptions }));
  };

  const filterAvailableRooms = (schedules, startDateGc, endDateGc) => {
    const start = new Date(startDateGc);
    const end = new Date(endDateGc);

    const occupiedRooms = new Set();

    schedules.forEach((schedule) => {
      const scheduleStart = new Date(schedule.start_date_gc);
      const scheduleEnd = new Date(schedule.end_date_gc);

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
          scheduleData.start_date_gc,
          scheduleData.end_date_gc
        );
        setRooms(filteredRooms);
      } catch (error) {
        console.error("Error filtering rooms:", error);
      }
    };

    if (scheduleData.start_date_gc && scheduleData.end_date_gc) {
      fetchAndFilterRooms();
    }
  }, [scheduleData.start_date_gc, scheduleData.end_date_gc]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    try {
      // Ensure and end_date are present in the submission

      if (!scheduleData.start_date_gc || !scheduleData.end_date_gc) {
        setErrorMessage("Start date and End date are required.");
        return;
      }

      // Validate dates
      if (
        new Date(scheduleData.end_date_gc) <
        new Date(scheduleData.start_date_gc)
      ) {
        setErrorMessage("End date cannot be earlier than Start date.");
        return;
      }

      if (!scheduleData.room_id || scheduleData.room_id.length === 0) {
        setErrorMessage("At least one room must be selected.");
        return;
      }

      // **Trainer Conflict Check**
      const response = await axios.get("/api/schedules", {
        params: {
          start_date_gc: scheduleData.start_date_gc,
          end_date_gc: scheduleData.end_date_gc,
        },
      });

      const conflictingSchedules = response.data.filter(
        (schedule) =>
          schedule._id !== currentSchedule._id && // Exclude the current schedule being updated
          schedule.trainer_id.some((trainer) =>
            scheduleData.trainer_id.includes(trainer)
          )
      );

      if (conflictingSchedules.length > 0) {
        const conflictingTrainerNames = conflictingSchedules.flatMap(
          (schedule) =>
            schedule.trainer_id
              .filter((trainer) => scheduleData.trainer_id.includes(trainer))
              .map((trainer) => trainer.first_name.en)
        );

        setErrorMessage(
          `Warning: The following trainers are already assigned in the selected date range: ${conflictingTrainerNames.join(
            ", "
          )}.`
        );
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
      console.error(
        "Error updating schedule:",
        error.response?.data || error.message
      );
      setErrorMessage(
        error.response?.data?.error ||
          "The selected room is already reserved during the specified date range.777"
      );
    }
  };

      
    
    
      // const [ethiopianDate, setEthiopianDate] = useState("");
      // const [gregorianDate, setGregorianDate] = useState("");
    
      const [startDateEc, setStartDateEc] = useState("");
      const [endDateEc, setEndDateEc] = useState("");
      
      const [startDateGc, setStartDateGc] = useState("");
      const [endDateGc, setEndDateGc] = useState("");
    
      
      const handleEthiopianStartDateChange = (dateEC) => {
        
        const [ eDay, eMonth, eYear ] = dateEC.ethiopian.split("/");
        const formattedEthiopianDate = `${String(eDay).padStart(2, "0")}/${String(eMonth).padStart(2, "0")}/${eYear}`;
    
        // alert(dateEC.ethiopian + " " + formattedEthiopianDate);
        // setRequestDateEc(formattedEthiopianDate);
        setStartDateEc(formattedEthiopianDate);

        scheduleData.start_date_ec = formattedEthiopianDate;
    
        const [month, day, year] = dateEC.gregorian.split("/");
        const formattedGregorianDate = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
    
        // setRequestDateGc(formattedGregorianDate);
    
        // Update the state
        setStartDateGc(formattedGregorianDate);

        scheduleData.start_date_gc = formattedGregorianDate;

        // handleChange();
      
      };
    
      const handleGregorianStartDateChange = (e) => {
        // alert(e.target.value);
        const dateGC = e.target.value; // Format: YYYY-MM-DD
    
        // setRequestDateGc(dateGC);
    
        // Update Gregorian date state
        setStartDateGc(dateGC);

        scheduleData.start_date_gc = dateGC;
        if (dateGC) {
          // Convert Gregorian date to Ethiopian date
          const [gYear, gMonth, gDay] = dateGC.split("-");
          // const { year: eYear, month: eMonth, day: eDay } = toEthiopian(
          //   Number(gYear),
          //   Number(gMonth),
          //   Number(gDay)
          // );
          const [ eYear, eMonth, eDay ] = toEthiopian(
            Number(gYear),
            Number(gMonth),
            Number(gDay)
          );
          // alert("gDay "+Number(gDay)+" gMonth "+Number(gMonth)+" gYear "+Number(gYear))
          // alert("daye "+daye+" monthe "+monthe+" yeare "+yeare)
          // alert("eDay "+eDay+" eMonth "+eMonth+" eYear "+eYear)
      
          // const [year, month, day] = toEthiopian(today.getFullYear(), today.getMonth() + 1, today.getDate());
          
          // Format Ethiopian date as "dd/mm/yyyy"
          const formattedEthiopianDate = `${String(eDay).padStart(2, "0")}/${String(eMonth).padStart(2, "0")}/${eYear}`;
      
          // setRequestDateEc(formattedEthiopianDate);
      
          // alert(formattedEthiopianDate)
          // Update Ethiopian date state
          setStartDateEc(formattedEthiopianDate);

          scheduleData.start_date_ec = formattedEthiopianDate;

          handleChange(e);
        }
      };
    
    
      
      const handleEthiopianEndDateChange = (dateEC) => {
        
        const [ eDay, eMonth, eYear ] = dateEC.ethiopian.split("/");
        const formattedEthiopianDate = `${String(eDay).padStart(2, "0")}/${String(eMonth).padStart(2, "0")}/${eYear}`;
    
        // alert(dateEC.ethiopian + " " + formattedEthiopianDate);
        // setRequestDateEc(formattedEthiopianDate);
        setEndDateEc(formattedEthiopianDate);

        scheduleData.end_date_ec = formattedEthiopianDate;
    
        const [month, day, year] = dateEC.gregorian.split("/");
        const formattedGregorianDate = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
    
        // setRequestDateGc(formattedGregorianDate);
    
        // Update the state
        setEndDateGc(formattedGregorianDate);

        scheduleData.end_date_gc = formattedGregorianDate;


        // handleChange();
      
      };
    
      const handleGregorianEndDateChange = (e) => {
        // alert(e.target.value);
        const dateGC = e.target.value; // Format: YYYY-MM-DD
    
        // setRequestDateGc(dateGC);
    
        // Update Gregorian date state
        setEndDateGc(dateGC);
          
        scheduleData.end_date_gc = dateGC;
      
        if(dateGC) {
          // Convert Gregorian date to Ethiopian date
          const [gYear, gMonth, gDay] = dateGC.split("-");
          // const { year: eYear, month: eMonth, day: eDay } = toEthiopian(
          //   Number(gYear),
          //   Number(gMonth),
          //   Number(gDay)
          // );
          const [ eYear, eMonth, eDay ] = toEthiopian(
            Number(gYear),
            Number(gMonth),
            Number(gDay)
          );
          // alert("gDay "+Number(gDay)+" gMonth "+Number(gMonth)+" gYear "+Number(gYear))
          // alert("daye "+daye+" monthe "+monthe+" yeare "+yeare)
          // alert("eDay "+eDay+" eMonth "+eMonth+" eYear "+eYear)
      
          // const [year, month, day] = toEthiopian(today.getFullYear(), today.getMonth() + 1, today.getDate());
          
          // Format Ethiopian date as "dd/mm/yyyy"
          const formattedEthiopianDate = `${String(eDay).padStart(2, "0")}/${String(eMonth).padStart(2, "0")}/${eYear}`;
      
          // setRequestDateEc(formattedEthiopianDate);
      
          // alert(formattedEthiopianDate)
          // Update Ethiopian date state
          setEndDateEc(formattedEthiopianDate);

          scheduleData.end_date_ec = formattedEthiopianDate;

          handleChange(e);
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
      {/* <div className="row">
          <div className="col-md-6 form-group mb-3">
            <label htmlFor="start_date_gc">Start Date</label>
            <input
              type="date"
              id="start_date_gc"
              name="start_date_gc"
              className="form-control"
              value={scheduleData.start_date_gc}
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
              value={scheduleData.end_date_gc}
              onChange={handleChange}
              required
            />
          </div>
        </div> */}

      <div className="row" style={{ marginBottom: "20px" }}>
        <div className="col-md-6">
          <div className="row">
            <div className="col-md-auto">
              <label htmlFor="start_date_ec">Start Date (EC)</label>
              <div style={{ flex: "1", maxWidth: "170px", marginTop: "-5px" }}>
                <EthiopianDatePicker
                  // value={startDateEc}
                  value={scheduleData.start_date_ec}
                  id="start_date_ec"
                  name="start_date_ec"
                  onSelect={handleEthiopianStartDateChange}
                  inputStyle={{ width: "170px", padding: "5px" }}
                  calendarStyle={{
                    width: "100%",
                    padding: "6px",
                    borderRadius: "4px",
                    border: "1px solid #ccc",
                    marginTop: "5px",
                    fontSize: "13px",
                  }}
                />
              </div>
            </div>
            <div className="col-md-auto">
              <label htmlFor="end_date_ec">End Date (EC)</label>
              <div style={{ flex: "1", maxWidth: "170px", marginTop: "-5px" }}>
                <EthiopianDatePicker
                  // value={endDateEc}
                  value={scheduleData.end_date_ec}
                  id="end_date_ec"
                  name="end_date_ec"
                  onSelect={handleEthiopianEndDateChange}
                  inputStyle={{ width: "170px", padding: "5px" }}
                  calendarStyle={{
                    width: "100%",
                    padding: "6px",
                    borderRadius: "4px",
                    border: "1px solid #ccc",
                    marginTop: "5px",
                    fontSize: "13px",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="row">
            <div className="col-md-auto">
              <label htmlFor="start_date_gc">Start Date (GC)</label>
              <input
                type="date"
                id="start_date_gc"
                name="start_date_gc"
                className="form-control"
                value={scheduleData.start_date_gc}
                // value={startDateGc}
                onChange={handleGregorianStartDateChange}
                required
              />
            </div>

            <div className="col-md-auto">
              <label htmlFor="end_date_gc">End Date (GC)</label>
              <input
                type="date"
                id="end_date_gc"
                name="end_date_gc"
                className="form-control"
                value={scheduleData.end_date_gc}
                // value={endDateGc}
                onChange={handleGregorianEndDateChange}
                required
              />
            </div>
          </div>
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
