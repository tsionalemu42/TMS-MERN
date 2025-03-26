import React, { useState, useEffect } from "react";
import axios from "axios";
//import { gregToEth } from "ethiopian-date"; // Import library for conversion
import EthiopianDatePicker from "../Utils/EthiopianDatePicker";
//import { toEthiopian, toGregorian } from "ethiopian-date";
import { toEthiopian, toGregorian } from "ethiopian-date";

const AddSchedule = ({ onAdd }) => {
  const [scheduleData, setScheduleData] = useState({
    schedule_name: "",
    start_date_ec: "",
    end_date_ec: "",
    start_date_gc: "",
    end_date_gc: "",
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
  const fetchSchedules = async () => {
    try {
      const response = await axios.get("/api/schedules");
      return response.data; // Use backend data directly
    } catch (error) {
      setErrorMessage("Error fetching schedules");
      return [];
    }
  };

  const filterRooms = async () => {
    const { start_date_gc, end_date_gc } = scheduleData;
    if (!start_date_gc || !end_date_gc) {
      setFilteredRooms(rooms); // Show all rooms if dates are not selected
      console.log(rooms);

      return;
    }

    try {
      const response = await axios.get("/api/schedules", {
        params: { start_date_gc, end_date_gc },
      });
      const occupiedRoomIds = response.data.flatMap(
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
        //setRooms(filteredRooms);
        setFilteredRooms(filteredRooms); // Ensure this is set properly
      } catch (error) {
        console.error("Error filtering rooms:", error);
      }
    };

    if (scheduleData.start_date_gc && scheduleData.end_date_gc) {
      fetchAndFilterRooms();
    } else {
      setFilteredRooms([]);
      setScheduleData((prev) => ({ ...prev, room_id: "" })); // Clear room selection
    }
  }, [scheduleData.start_date_gc, scheduleData.end_date_gc]);

  const handleAddButtonClick = async () => {
    const {
      role_id,
      start_date_gc,
      end_date_gc,
      trainer_id,
      start_date_ec,
      end_date_ec,
    } = scheduleData;
    const selectedRole = roles.find((role) => role._id === role_id);
    if (
      !selectedRole ||
      !start_date_gc ||
      !end_date_gc ||
      trainer_id.length === 0
    ) {
      // alert(
      //   "role " +
      //     selectedRole +
      //     " start " +
      //     start_date_ec +
      //     " end " +
      //     end_date_gc +
      //     " trainer_id " +
      //     trainer_id
      // );
      setErrorMessage(
        "Please fill in all required fields before adding a schedule."
      );
      return;
    }

    if (!scheduleData.start_date_ec || !scheduleData.end_date_ec) {
      setErrorMessage("Start date and End date are required.");
      return;
    }

    // Convert today's Gregorian date to Ethiopian
    const currentDateGC = new Date();
    const gcYear = currentDateGC.getFullYear();
    const gcMonth = currentDateGC.getMonth() + 1; // Months are 0-based in JS
    const gcDay = currentDateGC.getDate();

    const ethiopianDate = toEthiopian(gcYear, gcMonth, gcDay);
    if (!ethiopianDate || ethiopianDate.length !== 3) {
      setErrorMessage("Error converting current date to Ethiopian calendar.");
      return;
    }

    const [etYear, etMonth, etDay] = ethiopianDate;
    const currentDateEC = `${etDay}/${etMonth}/${etYear}`;

    console.log("Current Ethiopian Date:", currentDateEC);

    // Convert Ethiopian start and end dates to Gregorian for comparison
    const [startDay, startMonth, startYear] = start_date_ec.split("/");
    const [endDay, endMonth, endYear] = end_date_ec.split("/");

    const startGC = toGregorian(
      parseInt(startYear),
      parseInt(startMonth),
      parseInt(startDay)
    );
    const endGC = toGregorian(
      parseInt(endYear),
      parseInt(endMonth),
      parseInt(endDay)
    );
    const todayGC = toGregorian(etYear, etMonth, etDay); // Today's date in Gregorian

    // Create valid Date objects
    const startDateObj = new Date(startGC[0], startGC[1] - 1, startGC[2]);
    const endDateObj = new Date(endGC[0], endGC[1] - 1, endGC[2]);
    const currentDateObj = new Date(todayGC[0], todayGC[1] - 1, todayGC[2]);

    console.log("Start Date GC:", startDateObj);
    console.log("End Date GC:", endDateObj);
    console.log("Current Date GC:", currentDateObj);

    // Ensure valid dates
    if (
      isNaN(startDateObj.getTime()) ||
      isNaN(endDateObj.getTime()) ||
      isNaN(currentDateObj.getTime())
    ) {
      setErrorMessage("Invalid date format. Please select valid dates.");
      return;
    }

    // Validate date ranges
    if (startDateObj < currentDateObj) {
      setErrorMessage("Start date cannot be before today.");
      return;
    }

    if (endDateObj < startDateObj) {
      setErrorMessage("End date cannot be earlier than start date.");
      return;
    }

    // Continue with schedule creation...
    console.log("Dates are valid. Proceeding with schedule creation...");
    //     //console.log(startDateObj)
    try {
      const response = await axios.get("/api/schedules/nextNumber");
      const batchNumber = response.data.nextNumber;

      const generatedName = `${etYear}-${String(etMonth).padStart(
        2,
        "0"
      )}-B${batchNumber}-${selectedRole.short_name}`;
      const updatedScheduleData = {
        ...scheduleData,
        schedule_name: generatedName,
      };
      console.log("Generated Schedule Name:", generatedName);
      let createdSchedule;

      // Attempt to create the schedule
      const result = await axios.post("/api/schedules", updatedScheduleData);

      if (result.data.conflicting) {
        const proceed = window.confirm(
          `${result.data.message}\n\nDo you want to proceed with creating this schedule?`
        );

        if (!proceed) {
          // User cancels, show error message
          setErrorMessage("Please update the trainers and try again.");
          return;
        }

        // User confirms, try to save the schedule again
        const saveResult = await axios.post("/api/schedules", {
          ...updatedScheduleData,
          forceSave: true, // Optional: Add a flag to indicate forced save
        });

        if (saveResult.status === 201) {
          createdSchedule = saveResult.data;

          setInfoMessage("Schedule created successfully, despite conflicts.");
          onAdd(saveResult.data);
        } else {
          setErrorMessage("Failed to create schedule after confirmation.");
          return;
        }
      } else {
        createdSchedule = result.data;
        setInfoMessage("Schedule created successfully!");
        //onAdd(result.data);
      }

      onAdd(createdSchedule); // Pass the newly created schedule here
      setScheduleData({
        schedule_name: "",
        start_date_ec: "",
        end_date_ec: "",
        start_date_gc: "",
        end_date_gc: "",
        role_id: "",
        trainer_id: [],
        room_id: [],
        training_type: "New",
        schedule_status: "Upcoming",
      });
      setErrorMessage("");
    } catch (error) {
      setErrorMessage("Error adding schedule");
      console.error(error);
    }
  };

  // const handleAddButtonClick = async () => {
  //   const { role_id, start_date_gc, end_date_gc, trainer_id, start_date_ec, end_date_ec } = scheduleData;
  //   const selectedRole = roles.find((role) => role._id === role_id);

  //   if (!selectedRole || !start_date_gc || !end_date_gc || trainer_id.length === 0) {
  //     alert("Role: " + selectedRole + " Start: " + start_date_ec + " End: " + end_date_gc + " Trainer: " + trainer_id);
  //     setErrorMessage("Please fill in all required fields before adding a schedule.");
  //     return;
  //   }

  //   if (!start_date_ec || !end_date_ec) {
  //     setErrorMessage("Start date and End date are required.");
  //     return;
  //   }

  //   // Convert today's GC date to EC
  //   const currentDateGC = new Date();
  //   const { ey: currentYearEC, em: currentMonthEC, ed: currentDayEC } = toEthiopian(
  //     currentDateGC.getFullYear(),
  //     currentDateGC.getMonth() + 1,
  //     currentDateGC.getDate()
  //   );
  //   const currentDateEC = `${currentDayEC}/${currentMonthEC}/${currentYearEC}`;
  //   console.log("Current Ethiopian Date:", currentDateEC);

  //   // Convert EC start & end dates from DD/MM/YYYY to numbers
  //   const [startDay, startMonth, startYear] = start_date_ec.split("/").map(Number);
  //   const [endDay, endMonth, endYear] = end_date_ec.split("/").map(Number);
  //   const [currentDay, currentMonth, currentYear] = currentDateEC.split("/").map(Number);

  //   // Validate if start date is before today (in EC)
  //   if (
  //     startYear < currentYear ||
  //     (startYear === currentYear && startMonth < currentMonth) ||
  //     (startYear === currentYear && startMonth === currentMonth && startDay < currentDay)
  //   ) {
  //     setErrorMessage("Start date cannot be before today.");
  //     return;
  //   }

  //   // Validate if end date is before start date (in EC)
  //   if (
  //     endYear < startYear ||
  //     (endYear === startYear && endMonth < startMonth) ||
  //     (endYear === startYear && endMonth === startMonth && endDay < startDay)
  //   ) {
  //     setErrorMessage("End date cannot be earlier than Start date.");
  //     return;
  //   }

  //   if (!scheduleData.room_id || scheduleData.room_id.length === 0) {
  //     setErrorMessage("At least one room must be selected.");
  //     return;
  //   }

  //   try {
  //     // Fetch next batch number
  //     const response = await axios.get("/api/schedules/nextNumber");
  //     const batchNumber = response.data.nextNumber;

  //     // Use Ethiopian Year for batch naming
  //     const generatedName = `${startYear}-B${batchNumber}-${selectedRole.role_name.en}`;

  //     const updatedScheduleData = {
  //       ...scheduleData,
  //       schedule_name: generatedName,
  //     };

  //     console.log("Generated Schedule Name:", generatedName);
  //     let createdSchedule;

  //     // Attempt to create the schedule
  //     const result = await axios.post("/api/schedules", updatedScheduleData);

  //     if (result.data.conflicting) {
  //       const proceed = window.confirm(
  //         `${result.data.message}\n\nDo you want to proceed with creating this schedule?`
  //       );

  //       if (!proceed) {
  //         setErrorMessage("Please update the trainers and try again.");
  //         return;
  //       }

  //       // Force save the schedule
  //       const saveResult = await axios.post("/api/schedules", {
  //         ...updatedScheduleData,
  //         forceSave: true,
  //       });

  //       if (saveResult.status === 201) {
  //         createdSchedule = saveResult.data;
  //         setInfoMessage("Schedule created successfully, despite conflicts.");
  //         onAdd(saveResult.data);
  //       } else {
  //         setErrorMessage("Failed to create schedule after confirmation.");
  //         return;
  //       }
  //     } else {
  //       createdSchedule = result.data;
  //       setInfoMessage("Schedule created successfully!");
  //     }

  //     onAdd(createdSchedule);
  //     setScheduleData({
  //       schedule_name: "",
  //       start_date_ec: "",
  //       end_date_ec: "",
  //       start_date_gc: "",
  //       end_date_gc: "",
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

  const handleRoomToggle = (roomId) => {
    setScheduleData((prev) => {
      const newRoomIds = prev.room_id.includes(roomId)
        ? prev.room_id.filter((id) => id !== roomId)
        : [...prev.room_id, roomId];
      return { ...prev, room_id: newRoomIds };
    });
  };
  const handleSubmit = async () => {
    try {
      await axios.post("/api/schedules", scheduleData);
      onAdd();
      setScheduleData({
        schedule_name: "",
        start_date_ec: "",
        end_date_ec: "",
        start_date_gc: "",
        end_date_gc: "",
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

  // const updateScheduleName = async (roleId, startDateEc) => {
  //   const selectedRole = roles.find((role) => role._id === roleId);
  //   if (selectedRole && startDateEc) {
  //     const startDateObj = new Date(startDateEc);
  //     const month = String(startDateObj.getMonth() + 1).padStart(2, "0");
  //     const year = startDateObj.getFullYear();

  //     try {
  //       // Fetch the next schedule number
  //       const response = await axios.get("/api/schedules/nextNumber");
  //       const batchNumber = response.data.nextNumber;

  //       // Generate the schedule name
  //       const generatedName = `${year}${month}-B${batchNumber}-${selectedRole.role_name.en}`;
  //       console.log (generatedName)
  //       setScheduleData((prev) => ({ ...prev, schedule_name: generatedName }));
  //     } catch (error) {
  //       setErrorMessage("Error generating schedule name");
  //     }
  //   }
  // };
  // const handleMultiSelectChange = (e) => {
  //   const { options } = e.target;
  //   const selectedValues = Array.from(options)
  //     .filter((option) => option.selected)
  //     .map((option) => option.value);
  //   setScheduleData((prev) => ({ ...prev, trainer_id: selectedValues }));
  // };

  const handleMultiSelectChange = (value, field, isCheckbox = false) => {
    setScheduleData((prev) => {
      if (isCheckbox) {
        // Handle checkboxes (room_id)
        const updatedValues = prev[field].includes(value)
          ? prev[field].filter((id) => id !== value) // Uncheck: remove value
          : [...prev[field], value]; // Check: add value
        return { ...prev, [field]: updatedValues };
      } else {
        // Handle multi-select dropdown (trainer_id)
        const { options } = value.target;
        const selectedValues = Array.from(options)
          .filter((option) => option.selected)
          .map((option) => option.value);
        return { ...prev, [field]: selectedValues };
      }
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setErrorMessage("");

    if (name === "start_date_gc") {
      const selectedDate = new Date(value);
      const currentDate = new Date();
      currentDate.setHours(0, 0, 0, 0);

      if (selectedDate < currentDate) {
        setErrorMessage("Start date cannot be in the past.");
      }
    }

    if (name === "end_date_gc" && scheduleData.start_date_gc) {
      const startDate = new Date(scheduleData.start_date_gc);
      const endDate = new Date(value);

      if (endDate < startDate) {
        setErrorMessage("End date cannot be earlier than the start date.");
      }
    }

    // Update the schedule data regardless of validation
    setScheduleData((prev) => ({ ...prev, [name]: value }));
  };

  // const [ethiopianDate, setEthiopianDate] = useState("");
  // const [gregorianDate, setGregorianDate] = useState("");

  const [startDateEc, setStartDateEc] = useState("");
  const [endDateEc, setEndDateEc] = useState("");

  const [startDateGc, setStartDateGc] = useState("");
  const [endDateGc, setEndDateGc] = useState("");

  const handleEthiopianStartDateChange = (dateEC) => {
    const [eDay, eMonth, eYear] = dateEC.ethiopian.split("/");
    const formattedEthiopianDate = `${String(eDay).padStart(2, "0")}/${String(
      eMonth
    ).padStart(2, "0")}/${eYear}`;

    // alert(dateEC.ethiopian + " " + formattedEthiopianDate);
    // setRequestDateEc(formattedEthiopianDate);
    setStartDateEc(formattedEthiopianDate);

    scheduleData.start_date_ec = formattedEthiopianDate;

    const [month, day, year] = dateEC.gregorian.split("/");
    const formattedGregorianDate = `${year}-${month.padStart(
      2,
      "0"
    )}-${day.padStart(2, "0")}`;

    // setRequestDateGc(formattedGregorianDate);

    // Update the state
    setStartDateGc(formattedGregorianDate);

    scheduleData.start_date_gc = formattedGregorianDate;
  };

  const handleGregorianStartDateChange = (e) => {
    // alert(e.target.value);
    const dateGC = e.target.value; // Format: YYYY-MM-DD

    // setRequestDateGc(dateGC);

    // Update Gregorian date state
    setStartDateGc(dateGC);

    scheduleData.start_date_gc = dateGC;

    // Convert Gregorian date to Ethiopian date
    const [gYear, gMonth, gDay] = dateGC.split("-");
    // const { year: eYear, month: eMonth, day: eDay } = toEthiopian(
    //   Number(gYear),
    //   Number(gMonth),
    //   Number(gDay)
    // );
    const [eYear, eMonth, eDay] = toEthiopian(
      Number(gYear),
      Number(gMonth),
      Number(gDay)
    );
    // alert("gDay "+Number(gDay)+" gMonth "+Number(gMonth)+" gYear "+Number(gYear))
    // alert("daye "+daye+" monthe "+monthe+" yeare "+yeare)
    // alert("eDay "+eDay+" eMonth "+eMonth+" eYear "+eYear)

    // const [year, month, day] = toEthiopian(today.getFullYear(), today.getMonth() + 1, today.getDate());

    // Format Ethiopian date as "dd/mm/yyyy"
    const formattedEthiopianDate = `${String(eDay).padStart(2, "0")}/${String(
      eMonth
    ).padStart(2, "0")}/${eYear}`;

    // setRequestDateEc(formattedEthiopianDate);

    // alert(formattedEthiopianDate)
    // Update Ethiopian date state
    setStartDateEc(formattedEthiopianDate);

    scheduleData.start_date_ec = formattedEthiopianDate;

    handleChange(e);
  };

  const handleEthiopianEndDateChange = (dateEC) => {
    const [eDay, eMonth, eYear] = dateEC.ethiopian.split("/");
    const formattedEthiopianDate = `${String(eDay).padStart(2, "0")}/${String(
      eMonth
    ).padStart(2, "0")}/${eYear}`;

    // alert(dateEC.ethiopian + " " + formattedEthiopianDate);
    // setRequestDateEc(formattedEthiopianDate);
    setEndDateEc(formattedEthiopianDate);

    scheduleData.end_date_ec = formattedEthiopianDate;

    const [month, day, year] = dateEC.gregorian.split("/");
    const formattedGregorianDate = `${year}-${month.padStart(
      2,
      "0"
    )}-${day.padStart(2, "0")}`;

    // setRequestDateGc(formattedGregorianDate);

    // Update the state
    setEndDateGc(formattedGregorianDate);

    scheduleData.end_date_gc = formattedGregorianDate;
  };

  const handleGregorianEndDateChange = (e) => {
    // alert(e.target.value);
    const dateGC = e.target.value; // Format: YYYY-MM-DD

    // setRequestDateGc(dateGC);

    // Update Gregorian date state
    setEndDateGc(dateGC);

    scheduleData.end_date_gc = dateGC;

    // Convert Gregorian date to Ethiopian date
    const [gYear, gMonth, gDay] = dateGC.split("-");
    // const { year: eYear, month: eMonth, day: eDay } = toEthiopian(
    //   Number(gYear),
    //   Number(gMonth),
    //   Number(gDay)
    // );
    const [eYear, eMonth, eDay] = toEthiopian(
      Number(gYear),
      Number(gMonth),
      Number(gDay)
    );
    // alert("gDay "+Number(gDay)+" gMonth "+Number(gMonth)+" gYear "+Number(gYear))
    // alert("daye "+daye+" monthe "+monthe+" yeare "+yeare)
    // alert("eDay "+eDay+" eMonth "+eMonth+" eYear "+eYear)

    // const [year, month, day] = toEthiopian(today.getFullYear(), today.getMonth() + 1, today.getDate());

    // Format Ethiopian date as "dd/mm/yyyy"
    const formattedEthiopianDate = `${String(eDay).padStart(2, "0")}/${String(
      eMonth
    ).padStart(2, "0")}/${eYear}`;

    // setRequestDateEc(formattedEthiopianDate);

    // alert(formattedEthiopianDate)
    // Update Ethiopian date state
    setEndDateEc(formattedEthiopianDate);

    scheduleData.end_date_ec = formattedEthiopianDate;

    handleChange(e);
  };

  return (
    <form className="p-3">
      <h5 className="mb-4" style={{ fontWeight: "bold" }}>
        Add Schedule
      </h5>
      {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

      <div className="row">
        <div className="col-md-6 form-group mb-3">
          <label htmlFor="schedule_name" style={{ fontWeight: "bold" }}>
            Schedule Name
          </label>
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
          <label htmlFor="role_id" style={{ fontWeight: "bold" }}>
            Role
          </label>
          <select
            id="role_id"
            name="role_id"
            className="form-control"
            value={scheduleData.role_id}
            onChange={handleChange}
            required
          >
            {/* <option value="">Select Role</option> */}
            {/* {!scheduleData.role_id && <option value="">Select Role</option>} */}
            <option value="" disabled={!scheduleData.role_id}>
              Select Role
            </option>

            {roles.map((role) => (
              <option key={role._id} value={role._id}>
                {role.role_name.en || ""}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="row" style={{ marginBottom: "20px" }}>
        <div className="col-md-6">
          <div className="row">
            <div className="col-md-auto">
              <label htmlFor="start_date_ec" style={{ fontWeight: "bold" }}>
                Start Date (EC)
              </label>
              <div style={{ flex: "1", maxWidth: "170px", marginTop: "-5px" }}>
                <EthiopianDatePicker
                  value={startDateEc}
                  id="start_date_ec"
                  name="end_date_ec"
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
              <label htmlFor="end_date_ec" style={{ fontWeight: "bold" }}>
                End Date (EC)
              </label>
              <div style={{ flex: "1", maxWidth: "170px", marginTop: "-5px" }}>
                <EthiopianDatePicker
                  value={endDateEc}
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
              <label htmlFor="start_date_gc" style={{ fontWeight: "bold" }}>
                Start Date (GC)
              </label>
              <input
                type="date"
                id="start_date_gc"
                name="start_date_gc"
                className="form-control"
                // value={scheduleData.start_date_gc}
                value={startDateGc}
                onChange={handleGregorianStartDateChange}
                required
              />
            </div>

            <div className="col-md-auto">
              <label htmlFor="end_date_gc" style={{ fontWeight: "bold" }}>
                End Date (GC)
              </label>
              <input
                type="date"
                id="end_date_gc"
                name="end_date_gc"
                className="form-control"
                // value={scheduleData.end_date_gc}
                value={endDateGc}
                onChange={handleGregorianEndDateChange}
                required
              />
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {/* <div className="col-md-6 form-group mb-3">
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
        </div> */}
        {/* Trainer Selection */}
        <div className="col-md-6 form-group mb-3">
          <label htmlFor="trainer_id" style={{ fontWeight: "bold" }}>
            Trainers
          </label>
          <div id="trainer_id">
            {trainers.map((trainer) => (
              <div key={trainer._id} className="form-check">
                <input
                  type="checkbox"
                  id={`trainer_${trainer._id}`}
                  name="trainer_id"
                  value={trainer._id}
                  checked={scheduleData.trainer_id.includes(trainer._id)}
                  onChange={() =>
                    handleMultiSelectChange(trainer._id, "trainer_id", true)
                  } // ✅ Ensure correct argument
                  className="form-check-input"
                />
                <label
                  htmlFor={`trainer_${trainer._id}`}
                  className="form-check-label"
                >
                  {trainer.first_name.en}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="col-md-6 form-group mb-3">
          <label style={{ fontWeight: "bold" }}>Available Rooms:</label>
          {scheduleData.start_date_gc && scheduleData.end_date_gc ? (
            filteredRooms.length > 0 ? (
              filteredRooms.map((room) => (
                <div key={room._id} className="form-check">
                  <input
                    type="checkbox"
                    id={`room-${room._id}`}
                    className="form-check-input"
                    value={room._id}
                    style={{ maxHeight: "200px", overflowY: "auto" }}
                    checked={scheduleData.room_id.includes(room._id)}
                    onChange={() => handleRoomToggle(room._id)}
                  />
                  <label htmlFor={`room-${room._id}`}>
                    {/* {`${room.locationName} - ${room.buildingName} - Floor ${room.floorNumber} - Room ${room.roomNumber}`} */}
                    {`${room.locationName} - ${room.buildingName}- Room ${room.roomNumber} - Capacity: ${room.capacity}`}
                  </label>
                </div>
              ))
            ) : (
              <p className="text-danger">
                No rooms available for this date range.
              </p>
            )
          ) : (
            <p style={{ fontStyle: "italic" }}>
              Select start and end dates to view available rooms.
            </p>
          )}
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 form-group mb-3">
          <label htmlFor="training_type" style={{ fontWeight: "bold" }}>
            Training Type
          </label>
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
      <button
        type="button"
        className="btn btn-primary"
        onClick={handleAddButtonClick}
      >
        Add Schedule
      </button>
      {infoMessage && (
        <div className="alert alert-info mt-2">{infoMessage}</div>
      )}
    </form>
  );
};

export default AddSchedule;
