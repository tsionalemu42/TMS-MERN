// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import EthiopianDatePicker from "../Utils/EthiopianDatePicker";
// import { toEthiopian, toGregorian } from "ethiopian-date";

// const UpdateSchedule = ({ currentSchedule, onUpdate, setCurrentSchedule }) => {
//   const [scheduleData, setScheduleData] = useState({
//     schedule_name: "",
//     role_id: "",
//     start_date_ec: "",
//     end_date_ec: "",
//     start_date_gc: "",
//     end_date_gc: "",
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
//       setRooms(extractRooms(response.data));
//     } catch {
//       setErrorMessage("Error fetching rooms.");
//     }
//   };

//   const fetchSchedules = async () => {
//         try {
//           const response = await axios.get("/api/schedules");
//           return response.data; // Use backend data directly
//         } catch (error) {
//           setErrorMessage("Error fetching schedules");
//           return [];
//         }
//       };
//   const fetchScheduleDetails = async (scheduleId) => {
//     try {
//       const response = await axios.get(`/api/schedules/${scheduleId}`);
//       const fetchedSchedule = response.data;
//       setScheduleData({
//         ...fetchedSchedule,
//         start_date_gc: new Date(fetchedSchedule.start_date_gc)
//           .toISOString()
//           .split("T")[0],
//         end_date_gc: new Date(fetchedSchedule.end_date_gc)
//           .toISOString()
//           .split("T")[0],
//         role_id: fetchedSchedule.role_id?._id || "",
//         trainer_id: fetchedSchedule.trainer_id?.map((t) => t._id) || [],
//         // schedule_status: status,
//       });
//     } catch {
//       setErrorMessage("Error fetching schedule details.");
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
//           }))
//         )
//       )
//     );
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setScheduleData((prev) => ({ ...prev, [name]: value }));

//   const handleMultiSelectChange = (value, field, isCheckbox = false) => {
//     setScheduleData((prev) => {
//       if (isCheckbox) {
//         // Handle checkboxes (room_id)
//         const updatedValues = prev[field].includes(value)
//           ? prev[field].filter((id) => id !== value) // Uncheck: remove value
//           : [...prev[field], value]; // Check: add value
//         return { ...prev, [field]: updatedValues };
//       } else {
//         // Handle multi-select dropdown (trainer_id)
//         const { options } = value.target;
//         const selectedValues = Array.from(options)
//           .filter((option) => option.selected)
//           .map((option) => option.value);
//         return { ...prev, [field]: selectedValues };
//       }
//     });
//   };
  


//   useEffect(() => {
//           const fetchAndFilterRooms = async () => {
//             try {
//               const schedules = await fetchSchedules();
//               const occupiedRooms = new Set();
      
//               schedules.forEach((schedule) => {
//                 if (
//                   (new Date(scheduleData.start_date_gc) >= new Date(schedule.start_date_gc) &&
//                     new Date(scheduleData.start_date_gc) <= new Date(schedule.end_date_gc)) ||
//                   (new Date(scheduleData.end_date_gc) >= new Date(schedule.start_date_gc) &&
//                     new Date(scheduleData.end_date_gc) <= new Date(schedule.end_date_gc))
//                 ) {
//                   schedule.room_id.forEach((roomId) => occupiedRooms.add(roomId));
//                 }
//               });
      
//               const availableRooms = rooms.filter((room) => !occupiedRooms.has(room._id) || scheduleData.room_id.includes(room._id));
//               setFilteredRooms(availableRooms);
//             } catch (error) {
//               console.error("Error filtering rooms:", error);
//             }
//           };
      
//           if (scheduleData.start_date_gc && scheduleData.end_date_gc) fetchAndFilterRooms();
//         }, [scheduleData.start_date_gc, scheduleData.end_date_gc, rooms]);
      
// const handleSubmit = async (e) => {
//   e.preventDefault();
//   setErrorMessage("");
//   try {
//     if (new Date(scheduleData.end_date_gc) < new Date(scheduleData.start_date_gc)) {
//       setErrorMessage("End date cannot be earlier than start date.ss");
//       return;
//     }

//     if (scheduleData.room_id.length === 0) {
//       setErrorMessage("At least one room must be selected.");
//       return;
//     }
//     console.log("Submitting schedule data:", scheduleData);
//         console.log("Submitting scheduleData:", JSON.stringify(scheduleData, null, 2));
    
//     // Send update request to backend
//     const response = await axios.patch(`/api/schedules/${currentSchedule._id}`, {
//       ...scheduleData,
//       forceSave: false, // Ensure conflict check is active
//     });

//     const { schedule, warning } = response.data;

//     // If a trainer conflict is detected, prompt the user
//     if (warning) {
//       const userConfirmed = window.confirm(`${warning}\nDo you want to continue?`);

//       // If user cancels, stop the update process
//       if (!userConfirmed) return;

//       // Retry update request with forceSave to override conflicts
//       await axios.patch(`/api/schedules/${currentSchedule._id}`, {
//         ...scheduleData,
//         forceSave: true, // Allow saving despite conflicts
//       });
//     }

//     // Refresh data after a successful update
//     fetchScheduleDetails(currentSchedule._id);
//     onUpdate();
//     setCurrentSchedule(null);
//     alert("Schedule updated successfully!");
//   } catch (error) {
//     console.error("Error updating schedule:", error.response?.data || error.message);
//     setErrorMessage(error.response?.data?.message || "Error updating schedule.");
//   }
// };


//       const [startDateEc, setStartDateEc] = useState("");
//       const [endDateEc, setEndDateEc] = useState("");
      
//       const [startDateGc, setStartDateGc] = useState("");
//       const [endDateGc, setEndDateGc] = useState("");
    
      
//       const handleEthiopianStartDateChange = (dateEC) => {
        
//         const [ eDay, eMonth, eYear ] = dateEC.ethiopian.split("/");
//         const formattedEthiopianDate = `${String(eDay).padStart(2, "0")}/${String(eMonth).padStart(2, "0")}/${eYear}`;
    
//         // alert(dateEC.ethiopian + " " + formattedEthiopianDate);
//         // setRequestDateEc(formattedEthiopianDate);
//         setStartDateEc(formattedEthiopianDate);

//         scheduleData.start_date_ec = formattedEthiopianDate;
    
//         const [month, day, year] = dateEC.gregorian.split("/");
//         const formattedGregorianDate = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
    
//         // setRequestDateGc(formattedGregorianDate);
    
//         // Update the state
//         setStartDateGc(formattedGregorianDate);

//         scheduleData.start_date_gc = formattedGregorianDate;

//         // handleChange();
      
//       };
    
//       const handleGregorianStartDateChange = (e) => {
//         // alert(e.target.value);
//         const dateGC = e.target.value; // Format: YYYY-MM-DD
    
//         // setRequestDateGc(dateGC);
    
//         // Update Gregorian date state
//         setStartDateGc(dateGC);

//         scheduleData.start_date_gc = dateGC;
//         if (dateGC) {
//           // Convert Gregorian date to Ethiopian date
//           const [gYear, gMonth, gDay] = dateGC.split("-");
//           // const { year: eYear, month: eMonth, day: eDay } = toEthiopian(
//           //   Number(gYear),
//           //   Number(gMonth),
//           //   Number(gDay)
//           // );
//           const [ eYear, eMonth, eDay ] = toEthiopian(
//             Number(gYear),
//             Number(gMonth),
//             Number(gDay)
//           );
//           // alert("gDay "+Number(gDay)+" gMonth "+Number(gMonth)+" gYear "+Number(gYear))
//           // alert("daye "+daye+" monthe "+monthe+" yeare "+yeare)
//           // alert("eDay "+eDay+" eMonth "+eMonth+" eYear "+eYear)
      
//           // const [year, month, day] = toEthiopian(today.getFullYear(), today.getMonth() + 1, today.getDate());
          
//           // Format Ethiopian date as "dd/mm/yyyy"
//           const formattedEthiopianDate = `${String(eDay).padStart(2, "0")}/${String(eMonth).padStart(2, "0")}/${eYear}`;
      
//           // setRequestDateEc(formattedEthiopianDate);
      
//           // alert(formattedEthiopianDate)
//           // Update Ethiopian date state
//           setStartDateEc(formattedEthiopianDate);

//           scheduleData.start_date_ec = formattedEthiopianDate;

//           handleChange(e);
//         }
//       };
    
    
      
//       const handleEthiopianEndDateChange = (dateEC) => {
        
//         const [ eDay, eMonth, eYear ] = dateEC.ethiopian.split("/");
//         const formattedEthiopianDate = `${String(eDay).padStart(2, "0")}/${String(eMonth).padStart(2, "0")}/${eYear}`;
    
//         // alert(dateEC.ethiopian + " " + formattedEthiopianDate);
//         // setRequestDateEc(formattedEthiopianDate);
//         setEndDateEc(formattedEthiopianDate);

//         scheduleData.end_date_ec = formattedEthiopianDate;
    
//         const [month, day, year] = dateEC.gregorian.split("/");
//         const formattedGregorianDate = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
    
//         // setRequestDateGc(formattedGregorianDate);
    
//         // Update the state
//         setEndDateGc(formattedGregorianDate);

//         scheduleData.end_date_gc = formattedGregorianDate;
//         // handleChange();
//       };
//       const handleGregorianEndDateChange = (e) => {
//         // alert(e.target.value);
//         const dateGC = e.target.value; // Format: YYYY-MM-DD
//         // setRequestDateGc(dateGC);
//         // Update Gregorian date state
//         setEndDateGc(dateGC);
//         scheduleData.end_date_gc = dateGC;
//         // Convert Gregorian date to Ethiopian date
//         const [gYear, gMonth, gDay] = dateGC.split("-");
//         // const { year: eYear, month: eMonth, day: eDay } = toEthiopian(
//         //   Number(gYear),
//         //   Number(gMonth),
//         //   Number(gDay)
//         // );
//         const [ eYear, eMonth, eDay ] = toEthiopian(
//           Number(gYear),
//           Number(gMonth),
//           Number(gDay)
//         );
//         // alert("gDay "+Number(gDay)+" gMonth "+Number(gMonth)+" gYear "+Number(gYear))
//         // alert("daye "+daye+" monthe "+monthe+" yeare "+yeare)
//         // alert("eDay "+eDay+" eMonth "+eMonth+" eYear "+eYear)
    
//         // const [year, month, day] = toEthiopian(today.getFullYear(), today.getMonth() + 1, today.getDate());
        
//         // Format Ethiopian date as "dd/mm/yyyy"
//         const formattedEthiopianDate = `${String(eDay).padStart(2, "0")}/${String(eMonth).padStart(2, "0")}/${eYear}`;
//         // setRequestDateEc(formattedEthiopianDate);
    
//         // alert(formattedEthiopianDate)
//         // Update Ethiopian date state
//         setEndDateEc(formattedEthiopianDate);
//         scheduleData.end_date_ec = formattedEthiopianDate;
//         handleChange(e);

//       };
//             return (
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
  
//       <div className="row" style={{ marginBottom: "20px" }}>
//         <div className="col-md-6">
//           <div className="row">
//         <div className="col-md-auto">
//           <label htmlFor="start_date_ec">Start Date (EC)</label>
//           <div style={{ flex: "1", maxWidth: "170px", marginTop: "-5px" }}>             
//             <EthiopianDatePicker 
//               // value={startDateEc}
//               value={scheduleData.start_date_ec}
//               id="start_date_ec"
//               name="start_date_ec"
//               onSelect={handleEthiopianStartDateChange}
//               inputStyle={{ width: "170px", padding: "5px" }}
//               calendarStyle={{ 
//                 width: "100%",
//                 padding: "6px",
//                 borderRadius: "4px",
//                 border: "1px solid #ccc",
//                 marginTop: "5px",
//                 fontSize: "13px",
//               }}
//             />
//           </div> 
//         </div>
//         <div className="col-md-auto">
//           <label htmlFor="end_date_ec">End Date (EC)</label>
//           <div style={{ flex: "1", maxWidth: "170px", marginTop: "-5px" }}>             
//             <EthiopianDatePicker 
//               // value={endDateEc}
//               value={scheduleData.end_date_ec}
//               id="end_date_ec"
//               name="end_date_ec"
//               onSelect={handleEthiopianEndDateChange}
//               inputStyle={{ width: "170px", padding: "5px" }}
//               calendarStyle={{ 
//                 width: "100%",
//                 padding: "6px",
//                 borderRadius: "4px",
//                 border: "1px solid #ccc",
//                 marginTop: "5px",
//                 fontSize: "13px",
//               }}
//             />
//           </div>
//         </div>
//         </div>
//         </div>
        
//         <div className="col-md-6">
//           <div className="row">
//         <div className="col-md-auto">
//           <label htmlFor="start_date_gc">Start Date (GC)</label>
//           <input
//             type="date"
//             id="start_date_gc"
//             name="start_date_gc"
//             className="form-control"
//             value={scheduleData.start_date_gc}
//             // value={startDateGc}
//             onChange={handleGregorianStartDateChange}
//             required
//           />
//         </div>

//         <div className="col-md-auto">
//           <label htmlFor="end_date_gc">End Date (GC)</label>
//           <input
//             type="date"
//             id="end_date_gc"
//             name="end_date_gc"
//             className="form-control"
//             value={scheduleData.end_date_gc}
//             // value={endDateGc}
//             onChange={handleGregorianEndDateChange}
//             required
//           />
//         </div>
//         </div>
//         </div>

//       </div>
 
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
//   <label htmlFor="room_id">Rooms</label>
//   {filteredRooms.map((room) => (
//     <div key={room._id} className="form-check">
//       <input
//         type="checkbox"
//         id={room._id}
//         name="room_id"
//         className="form-check-input"
//         value={room._id}
//         checked={scheduleData.room_id.includes(room._id)}
//         // onChange={() => handleMultiSelectChange(room._id, "room_id")}
//         onChange={() => handleMultiSelectChange(room._id, "room_id", true)} // ✅ Pass true for checkboxes

//       />
//       <label htmlFor={room._id} className="form-check-label">
//         {`${room.locationName} - ${room.buildingName} - Floor ${room.floorNumber} - Room ${room.roomNumber} (Capacity: ${room.capacity}, Available: ${room.available ? "Yes" : "No"})`}
//       </label>
//     </div>
//   ))}
// </div>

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
//         {/* {warningMessage && <div className="alert alert-warning mt-2">{warningMessage}</div>} */}

//       </form>
//     );
//   };}
  
//   export default UpdateSchedule;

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
      setRooms(extractRooms(response.data));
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
      setScheduleData({
        ...fetchedSchedule,
        start_date_gc: new Date(fetchedSchedule.start_date_gc)
          .toISOString()
          .split("T")[0],
        end_date_gc: new Date(fetchedSchedule.end_date_gc)
          .toISOString()
          .split("T")[0],
        role_id: fetchedSchedule.role_id?._id || "",
        trainer_id: fetchedSchedule.trainer_id?.map((t) => t._id) || [],
        // schedule_status: status,
      });
    } catch {
      setErrorMessage("Error fetching schedule details.");
    }
  };

  const extractRooms = (trainingCenters) => {
    return trainingCenters.flatMap((center) =>
      center.buildings.flatMap((building) =>
        building.floors.flatMap((floor) =>
          floor.rooms.map((room) => ({
            _id: room._id,
            locationName: center.locationName,
            buildingName: building.buildingName,
            floorNumber: floor.floorNumber,
            roomNumber: room.roomNumber,
            capacity: room.capacity,
          }))
        )
      )
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setScheduleData((prev) => ({ ...prev, [name]: value }));
  };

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
  


  useEffect(() => {
          const fetchAndFilterRooms = async () => {
            try {
              const schedules = await fetchSchedules();
              const occupiedRooms = new Set();
      
              schedules.forEach((schedule) => {
                if (
                  (new Date(scheduleData.start_date_gc) >= new Date(schedule.start_date_gc) &&
                    new Date(scheduleData.start_date_gc) <= new Date(schedule.end_date_gc)) ||
                  (new Date(scheduleData.end_date_gc) >= new Date(schedule.start_date_gc) &&
                    new Date(scheduleData.end_date_gc) <= new Date(schedule.end_date_gc))
                ) {
                  schedule.room_id.forEach((roomId) => occupiedRooms.add(roomId));
                }
              });
      
              const availableRooms = rooms.filter((room) => !occupiedRooms.has(room._id) || scheduleData.room_id.includes(room._id));
              setFilteredRooms(availableRooms);
            } catch (error) {
              console.error("Error filtering rooms:", error);
            }
          };
      
          if (scheduleData.start_date_gc && scheduleData.end_date_gc) fetchAndFilterRooms();
        }, [scheduleData.start_date_gc, scheduleData.end_date_gc, rooms]);
      
const handleSubmit = async (e) => {
  e.preventDefault();
  setErrorMessage("");
  try {
    if (new Date(scheduleData.end_date_gc) < new Date(scheduleData.start_date_gc)) {
      setErrorMessage("End date cannot be earlier than start date.ss");
      return;
    }

    if (scheduleData.room_id.length === 0) {
      setErrorMessage("At least one room must be selected.");
      return;
    }
    console.log("Submitting schedule data:", scheduleData);
        console.log("Submitting scheduleData:", JSON.stringify(scheduleData, null, 2));
    
    // Send update request to backend
    const response = await axios.patch(`/api/schedules/${currentSchedule._id}`, {
      ...scheduleData,
      forceSave: false, // Ensure conflict check is active
    });

    const { schedule, warning } = response.data;

    // If a trainer conflict is detected, prompt the user
    if (warning) {
      const userConfirmed = window.confirm(`${warning}\nDo you want to continue?`);

      // If user cancels, stop the update process
      if (!userConfirmed) return;

      // Retry update request with forceSave to override conflicts
      await axios.patch(`/api/schedules/${currentSchedule._id}`, {
        ...scheduleData,
        forceSave: true, // Allow saving despite conflicts
      });
    }

    // Refresh data after a successful update
    fetchScheduleDetails(currentSchedule._id);
    onUpdate();
    setCurrentSchedule(null);
    alert("Schedule updated successfully!");
  } catch (error) {
    console.error("Error updating schedule:", error.response?.data || error.message);
    setErrorMessage(error.response?.data?.message || "Error updating schedule.");
  }
};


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
  {filteredRooms.map((room) => (
    <div key={room._id} className="form-check">
      <input
        type="checkbox"
        id={room._id}
        name="room_id"
        className="form-check-input"
        value={room._id}
        checked={scheduleData.room_id.includes(room._id)}
        // onChange={() => handleMultiSelectChange(room._id, "room_id")}
        onChange={() => handleMultiSelectChange(room._id, "room_id", true)} // ✅ Pass true for checkboxes

      />
      <label htmlFor={room._id} className="form-check-label">
        {`${room.locationName} - ${room.buildingName} - Floor ${room.floorNumber} - Room ${room.roomNumber} (Capacity: ${room.capacity}, Available: ${room.available ? "Yes" : "No"})`}
      </label>
    </div>
  ))}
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
        {/* {warningMessage && <div className="alert alert-warning mt-2">{warningMessage}</div>} */}

      </form>
    );
  };
  
  export default UpdateSchedule;
  

 