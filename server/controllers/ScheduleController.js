const mongoose = require("mongoose");
const Schedule = require("../models/Schedule");
const TrainingCenter = require("../models/TrainingCenter");
const Role = require("../models/Role");



// Create a new schedule
// exports.createSchedule = async (req, res) => {
//   try {
//     const { start_date, end_date, room_id, ...scheduleData } = req.body;

//     // Get the current date
//     const currentDate = new Date();

//     // Automatically set schedule_status based on the dates
//     let scheduleStatus = "Upcoming"; // Default status is Upcoming

//     if (
//       currentDate > new Date(start_date) &&
//       currentDate < new Date(end_date)
//     ) {
//       scheduleStatus = "In Progress"; // If the current date is between start and end date
//     } else if (currentDate > new Date(end_date)) {
//       scheduleStatus = "Completed"; // If the current date is after the end date
//     }

//     // Verify that the room_id exists in TrainingCenter
//     const trainingCenter = await TrainingCenter.findOne({
//       "buildings.floors.rooms._id": room_id,
//     });
//     if (!trainingCenter) {
//       return res
//         .status(404)
//         .json({ message: "Room not found in any training center" });
//     }

//     // Create a new schedule with the room_id reference and schedule status
//     const newSchedule = new Schedule({
//       ...scheduleData,
//       room_id,
//       start_date: new Date(start_date),
//       end_date: new Date(end_date),
//       schedule_status: scheduleStatus, // Automatically set schedule_status
//     });

//     await newSchedule.save();
//     res.status(201).json(newSchedule);
//   } catch (error) {
//     res
//       .status(500)
//       .json({ message: "Error creating schedule", error: error.message });
//   }
// };
// exports.createSchedule = async (req, res) => {
//   try {
//     const { start_date, end_date, room_id, ...scheduleData } = req.body;

//     // Validate input
//     if (!start_date || !end_date || isNaN(new Date(start_date)) || isNaN(new Date(end_date))) {
//       return res.status(400).json({ message: "Invalid or missing start_date or end_date" });
//     }

//     if (!room_id) {
//       return res.status(400).json({ message: "room_id is required" });
//     }

//     // Get the current date
//     const currentDate = new Date();

//     // Automatically set schedule_status based on the dates
//     let scheduleStatus = "Upcoming"; // Default status is Upcoming
//     if (currentDate > new Date(start_date) && currentDate < new Date(end_date)) {
//       scheduleStatus = "In Progress"; // If the current date is between start and end date
//     } else if (currentDate > new Date(end_date)) {
//       scheduleStatus = "Completed"; // If the current date is after the end date
//     }

//     // Verify that the room_id exists in TrainingCenter
//     const trainingCenter = await TrainingCenter.findOne({
//       "buildings.floors.rooms._id": room_id,
//     });
//     console.log("Training Center:", trainingCenter);
//     if (!trainingCenter) {
//       return res
//         .status(404)
//         .json({ message: "Room not found in any training center" });
//     }

//     // Create a new schedule with the room_id reference and schedule status
//     const newSchedule = new Schedule({
//       ...scheduleData,
//       room_id,
//       start_date: new Date(start_date),
//       end_date: new Date(end_date),
//       schedule_status: scheduleStatus, // Automatically set schedule_status
//     });

//     await newSchedule.save();
//     res.status(201).json(newSchedule);
//   } catch (error) {
//     console.error("Error creating schedule:", error);
//     res
//       .status(500)
//       .json({ message: "Error creating schedule", error: error.message });
//   }
// };



// exports.getScheduleCount = async (req, res) => {
//   try {
//     const { month, year } = req.query;

//     if (!month || !year) {
//       return res.status(400).json({ message: "Missing required parameters" });
//     }

//     // Fetch schedules matching the month and year
//     const count = await Schedule.countDocuments({
//       start_date: {
//         $gte: new Date(`${year}-${month}-01`),
//         $lt: new Date(`${year}-${month}-31`),
//       },
//     });

//     res.status(200).json({ count });
//   } catch (error) {
//     res.status(500).json({
//       message: "Error fetching schedule count",
//       error: error.message,
//     });
//   }
// };


// exports.createSchedule = async (req, res) => {
//   try {
//     const { start_date, end_date, trainer_id, room_id, ...scheduleData } = req.body;

//     // Validate input
//     if (!start_date || !end_date || isNaN(new Date(start_date)) || isNaN(new Date(end_date))) {
//       return res.status(400).json({ message: "Invalid or missing start_date or end_date" });
//     }

//     if (!room_id) {
//       return res.status(400).json({ message: "room_id is required" });
//     }

//     // Get the current date
//     const currentDate = new Date();

//     // Automatically set schedule_status based on the dates
//     let scheduleStatus = "Upcoming"; // Default status is Upcoming
//     if (currentDate > new Date(start_date) && currentDate < new Date(end_date)) {
//       scheduleStatus = "In Progress"; // If the current date is between start and end date
//     } else if (currentDate > new Date(end_date)) {
//       scheduleStatus = "Completed"; // If the current date is after the end date
//     }

//     // Verify that the room_id exists in TrainingCenter
//     const trainingCenter = await TrainingCenter.findOne({
//       "buildings.floors.rooms._id": room_id,
//     });
//     if (!trainingCenter) {
//       return res
//         .status(404)
//         .json({ message: "Room not found in any training center" });
//     }

//     // Check for conflicting trainer assignments
//     const conflictingSchedules = await Schedule.find({
//       trainer_id: { $in: trainer_id }, // Check if any of the trainers are in the schedules
//       $or: [
//         {
//           start_date: { $lte: new Date(end_date) },
//           end_date: { $gte: new Date(start_date) },
//         },
//       ],
//     }).populate("trainer_id");

//     if (conflictingSchedules.length > 0) {
//       const conflictingTrainerNames = conflictingSchedules
//         .flatMap((schedule) => schedule.trainer_id)
//         .filter((trainer) => trainer_id.includes(trainer._id.toString()))
//         .map((trainer) => trainer.first_name.en);

//       return res.status(409).json({
//         message: `The following trainers are already assigned to other schedules in the selected date range: ${conflictingTrainerNames.join(
//           ", "
//         )}.`,
//       });
//     }

//     // Create a new schedule with the room_id reference and schedule status
//     const newSchedule = new Schedule({
//       ...scheduleData,
//       trainer_id,
//       room_id,
//       start_date: new Date(start_date),
//       end_date: new Date(end_date),
//       schedule_status: scheduleStatus,
//     });

//     await newSchedule.save();
//     res.status(201).json(newSchedule);
//   } catch (error) {
//     console.error("Error creating schedule:", error);
//     res
//       .status(500)
//       .json({ message: "Error creating schedule", error: error.message });
//   }
// };


// exports.createSchedule = async (req, res) => {
//   try {
//     const { start_date, end_date, trainer_id, room_id, ...scheduleData } = req.body;

//     // Validate input
//     if (!start_date || !end_date || isNaN(new Date(start_date)) || isNaN(new Date(end_date))) {
//       return res.status(400).json({ message: "Invalid or missing start_date or end_date" });
//     }

//     if (!room_id) {
//       return res.status(400).json({ message: "room_id is required" });
//     }

//     // Automatically set schedule_status based on the dates
//     const currentDate = new Date();
//     let scheduleStatus = "Upcoming";
//     if (currentDate > new Date(start_date) && currentDate < new Date(end_date)) {
//       scheduleStatus = "In Progress";
//     } else if (currentDate > new Date(end_date)) {
//       scheduleStatus = "Completed";
//     }


//     // Verify that the room_id exists in TrainingCenter
//     const trainingCenter = await TrainingCenter.findOne({
//       "buildings.floors.rooms._id": room_id,
//     });
//     if (!trainingCenter) {
//       return res
//         .status(404)
//         .json({ message: "Room not found in any training center" });
//     }
//     // Check for conflicting trainer assignments
//     const conflictingSchedules = await Schedule.find({
//       trainer_id: { $in: trainer_id },
//       $or: [
//         {
//           start_date: { $lte: new Date(end_date) },
//           end_date: { $gte: new Date(start_date) },
//         },
//       ],
//     }).populate("trainer_id");

//     const conflictingTrainerNames = conflictingSchedules
//       .flatMap((schedule) => schedule.trainer_id)
//       .filter((trainer) => trainer_id.includes(trainer._id.toString()))
//       .map((trainer) => trainer.first_name.en);

//     if (conflictingTrainerNames.length > 0) {
//       // Send conflicting trainers as part of the response
//       return res.status(200).json({
//         message: `Warning: The following trainers are already assigned in the selected date range: ${conflictingTrainerNames.join(
//           ", "
//         )}.`,
//         conflicting: true,
//         conflictingTrainers: conflictingTrainerNames,
//       });
//     }

//     // Create a new schedule
//     const newSchedule = new Schedule({
//       ...scheduleData,
//       trainer_id,
//       room_id,
//       start_date: new Date(start_date),
//       end_date: new Date(end_date),
//       schedule_status: scheduleStatus,
//     });

//     await newSchedule.save();
//     res.status(201).json({ message: "Schedule created successfully", conflicting: false });
//   } catch (error) {
//     console.error("Error creating schedule:", error);
//     res.status(500).json({ message: "Error creating schedule", error: error.message });
//   }
// };
exports.createSchedule = async (req, res) => {
  try {
    const { start_date, end_date, trainer_id, room_id, forceSave, ...scheduleData } = req.body;

    // Validate input
    if (!start_date || !end_date || isNaN(new Date(start_date)) || isNaN(new Date(end_date))) {
      return res.status(400).json({ message: "Invalid or missing start_date or end_date" });
    }

    if (!room_id) {
      return res.status(400).json({ message: "room_id is required" });
    }

    // Automatically set schedule_status
    const currentDate = new Date();
    let scheduleStatus = "Upcoming";
    if (currentDate > new Date(start_date) && currentDate < new Date(end_date)) {
      scheduleStatus = "In Progress";
    } else if (currentDate > new Date(end_date)) {
      scheduleStatus = "Completed";
    }

    // Check for conflicts if not forced
    if (!forceSave) {
      const conflictingSchedules = await Schedule.find({
        trainer_id: { $in: trainer_id },
        $or: [
          {
            start_date: { $lte: new Date(end_date) },
            end_date: { $gte: new Date(start_date) },
          },
        ],
      }).populate("trainer_id");

      const conflictingTrainerNames = conflictingSchedules
        .flatMap((schedule) => schedule.trainer_id)
        .filter((trainer) => trainer_id.includes(trainer._id.toString()))
        .map((trainer) => trainer.first_name.en);

      if (conflictingTrainerNames.length > 0) {
        return res.status(200).json({
          message: `Warning: The following trainers are already assigned in the selected date range: ${conflictingTrainerNames.join(
            ", "
          )}.`,
          conflicting: true,
          conflictingTrainers: conflictingTrainerNames,
        });
      }
    }

    // Create the schedule
    const newSchedule = new Schedule({
      ...scheduleData,
      trainer_id,
      room_id,
      start_date: new Date(start_date),
      end_date: new Date(end_date),
      schedule_status: scheduleStatus,
    });

    await newSchedule.save();
    res.status(201).json({ message: "Schedule created successfully", conflicting: false });
  } catch (error) {
    console.error("Error creating schedule:", error);
    res.status(500).json({ message: "Error creating schedule", error: error.message });
  }
};

exports.getScheduleCount = async (req, res) => {
  try {
    // Fetch the total count of schedules (ignore month/year, count all schedules)
    const count = await Schedule.countDocuments();

    res.status(200).json({ count });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching schedule count",
      error: error.message,
    });
  }
};

const Counter = require("../models/Counter");

exports.getNextScheduleNumber = async (req, res) => {
  try {
    // Use the specific _id defined in the database
    const result = await Counter.findOneAndUpdate(
      { _id: "scheduleCounter" }, // String-based _id
      { $inc: { value: 1 } }, // Increment value by 1
      { new: true, upsert: true } // Return updated document, create if doesn't exist
    );

    res.status(200).json({ nextNumber: result.value });
  } catch (error) {
    console.error("Error fetching schedule:", error);
    res.status(500).json({
      message: "Error fetching schedule",
      error: error.message,
    });
  }
};



exports.getAllSchedules = async (req, res) => {
  try {
    const schedules = await Schedule.find()
      .populate("role_id", "role_name") // Populate role_id with role_name
      .populate({
        path: "trainer_id", // Populate trainer details
        select: "first_name middle_name last_name", // Fetch only necessary fields
      })
      .populate({
        path: "room_id", // Populate room details
        select: "roomNumber capacity available", // Fetch room fields
        populate: {
          path: "building", // Populate the building associated with the room
          select: "buildingName", // Fetch building name
          populate: {
            path: "training_center", // Populate the training center associated with the building
            select: "locationName", // Fetch training center location name
          },
        },
      })
      .exec(); // Execute the query

    res.status(200).json(schedules);
  } catch (error) {
    console.error("Error fetching schedules:", error.message);
    res.status(500).json({ message: "Error fetching schedules", error: error.message });
  }
};


// exports.getScheduleById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const schedule = await Schedule.findById(id);
//     if (!schedule) {
//       return res.status(404).json({ message: "Schedule not found" });
//     }
//     res.status(200).json(schedule);
//   } catch (error) {
//     res
//       .status(500)
//       .json({ message: "Error fetching schedule", error: error.message });
//   }
// };


exports.getScheduleById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "Schedule ID is required" });
    }

    const schedule = await Schedule.findById(id)
      .populate("role_id", "role_name")
      .populate("trainer_id", "name");

    if (!schedule) {
      return res.status(404).json({ message: "Schedule not found" });
    }

    res.status(200).json(schedule);
  } catch (error) {
    console.error("Error fetching schedule:", error);
    res.status(500).json({ message: "Error fetching schedule", error: error.message });
  }
};


// exports.getAvailableRooms = async (req, res) => {
//   try {
//     const { start_date, end_date, schedule_id } = req.query;

//     if (!start_date || !end_date) {
//       return res.status(400).json({ error: "Start date and end date are required." });
//     }

//     const startDate = new Date(start_date);
//     const endDate = new Date(end_date);

//     // Fetch all room IDs already booked in the given date range
//     const conflictingSchedules = await Schedule.find({
//       _id: { $ne: schedule_id }, // Exclude the current schedule if editing
//       $or: [
//         { start_date: { $lte: endDate }, end_date: { $gte: startDate } }, // Overlapping date range
//       ],
//     });

//     const bookedRoomIds = conflictingSchedules
//       .flatMap((schedule) => schedule.room_id.map((roomId) => roomId.toString()));

//     // Fetch all available rooms from the training centers
//     const trainingCenters = await TrainingCenter.find();

//     const availableRooms = trainingCenters.flatMap((center) =>
//       center.buildings.flatMap((building) =>
//         building.floors.flatMap((floor) =>
//           floor.rooms.filter(
//             (room) =>
//               room.available && !bookedRoomIds.includes(room._id.toString()) // Filter out booked rooms
//           )
//         )
//       )
//     );

//     res.json(availableRooms);
//   } catch (error) {
//     console.error("Error fetching available rooms:", error);
//     res.status(500).json({ error: "Failed to fetch available rooms." });
//   }
// };
// exports.getAvailableRooms = async (req, res) => {
//   try {
//     const { start_date, end_date, schedule_id } = req.query;

//     if (!start_date || !end_date) {
//       return res.status(400).json({ error: "Start date and end date are required." });
//     }

//     const startDate = new Date(start_date);
//     const endDate = new Date(end_date);

//     // Fetch all room IDs already booked in the given date range
//     const conflictingSchedules = await Schedule.find({
//       _id: { $ne: schedule_id }, // Exclude the current schedule if editing
//       $or: [
//         { start_date: { $lte: endDate }, end_date: { $gte: startDate } }, // Overlapping date range
//       ],
//     });

//     const bookedRoomIds = conflictingSchedules.map((schedule) => schedule.room_id.toString());

//     // Fetch all training centers and filter available rooms
//     const trainingCenters = await TrainingCenter.find();

//     const availableRooms = trainingCenters.flatMap((center) =>
//       center.buildings.flatMap((building) =>
//         building.floors.flatMap((floor) =>
//           floor.rooms.filter(
//             (room) =>
//               room.available && !bookedRoomIds.includes(room._id.toString()) // Ensure room is not booked
//           )
//         )
//       )
//     );

//     // Return the filtered list of available rooms
//     res.json(availableRooms);
//   } catch (error) {
//     console.error("Error fetching available rooms:", error);
//     res.status(500).json({ error: "Failed to fetch available rooms." });
//   }
// };

exports.getAvailableRooms = async (req, res) => {
  try {
    const { start_date, end_date, schedule_id } = req.query;

    if (!start_date || !end_date) {
      return res.status(400).json({ error: "Start date and end date are required." });
    }

    const startDate = new Date(start_date);
    const endDate = new Date(end_date);

    // Fetch all room IDs already booked in the given date range
    const conflictingSchedules = await Schedule.find({
      _id: { $ne: schedule_id }, // Exclude the current schedule if editing
      $or: [
        { start_date: { $lte: endDate }, end_date: { $gte: startDate } }, // Overlapping date range
      ],
    });

    const bookedRoomIds = conflictingSchedules.map((schedule) => schedule.room_id?.toString());

    // Fetch all training centers and filter available rooms
    const trainingCenters = await TrainingCenter.find();

    const availableRooms = trainingCenters.flatMap((center) =>
      (center.buildings || []).flatMap((building) =>
        (building.floors || []).flatMap((floor) =>
          (floor.rooms || []).filter((room) =>
            room.available && !bookedRoomIds.includes(room._id?.toString())
          ).map((room) => ({
            ...room.toObject(),
            locationName: center.locationName || "Unknown Location",
            buildingName: building.buildingName || "Unknown Building",
            floorNumber: floor.floorNumber || "Unknown Floor",
          }))
        )
      )
    );

    // Return the filtered list of available rooms
    res.json(availableRooms);
  } catch (error) {
    console.error("Error fetching available rooms:", error.message, { stack: error.stack });
    res.status(500).json({ error: "Failed to fetch available rooms." });
  }
};





// exports.updateSchedule = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { role_id, start_date, end_date, ...scheduleData } = req.body;

//     if (!id) {
//       return res.status(400).json({ message: "Schedule ID is required" });
//     }

//     if (!start_date || !end_date) {
//       return res.status(400).json({ message: "Start date and End date are required." });
//     }

//     const startDate = new Date(start_date);
//     const endDate = new Date(end_date);
//     const currentDate = new Date();

//     if (startDate < currentDate) {
//       return res.status(400).json({ message: "Start date cannot be in the past." });
//     }

//     if (endDate < startDate) {
//       return res.status(400).json({ message: "End date cannot be earlier than Start date." });
//     }

//     let scheduleStatus = "Upcoming";
//     if (currentDate > startDate && currentDate < endDate) {
//       scheduleStatus = "In Progress";
//     } else if (currentDate > endDate) {
//       scheduleStatus = "Completed";
//     }

//     // Find the existing schedule
//     const existingSchedule = await Schedule.findById(id).populate("role_id", "role_name");
//     if (!existingSchedule) {
//       return res.status(404).json({ message: "Schedule not found" });
//     }

//     // Preserve the number after "B" in the schedule name
//     const scheduleNameParts = existingSchedule.schedule_name.split("-");
//     const preservedNumber = scheduleNameParts[1]; // Extract "-B123-" part
//     const roleName = role_id
//       ? (await Role.findById(role_id)).role_name
//       : existingSchedule.role_id.role_name;

//     // Recalculate the yearmonth part
//     const year = startDate.getFullYear();
//     const month = String(startDate.getMonth() + 1).padStart(2, "0");
//     const updatedYearMonth = `${year}${month}`;

//     // Reconstruct the schedule name
//     const updatedScheduleName = `${updatedYearMonth}-${preservedNumber}-${roleName}`;

//     const updatedData = {
//       ...scheduleData,
//       role_id,
//       room_id: existingSchedule.room_id, // Preserve room_id if not provided in the request
//       start_date: startDate,
//       end_date: endDate,
//       schedule_status: scheduleStatus,
//       schedule_name: updatedScheduleName,
//     };

//     const updatedSchedule = await Schedule.findByIdAndUpdate(id, updatedData, {
//       new: true,
//       runValidators: true,
//     }).populate("role_id", "role_name");

//     res.status(200).json(updatedSchedule);
//   } catch (error) {
//     console.error("Detailed Error:", {
//       message: error.message,
//       stack: error.stack,
//     });

//     res.status(500).json({
//       message: "Error updating schedule",
//       error: error.message,
//     });
//   }
// };


// Delete a schedule
// exports.updateSchedule = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { role_id, start_date, end_date, roomDetails, ...scheduleData } = req.body;

//     if (!id) {
//       return res.status(400).json({ message: "Schedule ID is required" });
//     }

//     if (!start_date || !end_date) {
//       return res.status(400).json({ message: "Start date and End date are required." });
//     }

//     const startDate = new Date(start_date);
//     const endDate = new Date(end_date);
//     const currentDate = new Date();

//     if (startDate < currentDate) {
//       return res.status(400).json({ message: "Start date cannot be in the past." });
//     }

//     if (endDate < startDate) {
//       return res.status(400).json({ message: "End date cannot be earlier than Start date." });
//     }

//     let scheduleStatus = "Upcoming";
//     if (currentDate > startDate && currentDate < endDate) {
//       scheduleStatus = "In Progress";
//     } else if (currentDate > endDate) {
//       scheduleStatus = "Completed";
//     }

//     // Find the existing schedule
//     const existingSchedule = await Schedule.findById(id).populate("role_id", "role_name");
//     if (!existingSchedule) {
//       return res.status(404).json({ message: "Schedule not found" });
//     }

//     // Validate and fetch the room based on `roomDetails`
//     let updatedRoomId = existingSchedule.room_id;
//     if (roomDetails) {
//       const { locationName, buildingName, floorNumber, roomNumber } = roomDetails;

//       const trainingCenter = await TrainingCenter.findOne({ locationName });
//       if (!trainingCenter) {
//         return res.status(404).json({ message: "Training Center not found" });
//       }

//       const building = trainingCenter.buildings.find(
//         (b) => b.buildingName === buildingName
//       );
//       if (!building) {
//         return res.status(404).json({ message: "Building not found" });
//       }

//       const floor = building.floors.find((f) => f.floorNumber === floorNumber);
//       if (!floor) {
//         return res.status(404).json({ message: "Floor not found" });
//       }

//       const room = floor.rooms.find((r) => r.roomNumber === roomNumber);
//       if (!room) {
//         return res.status(404).json({ message: "Room not found" });
//       }

//       if (!room.available) {
//         return res.status(400).json({ message: "Room is not available." });
//       }

//       // Update the room availability (optional)
//       room.available = false;
//       await trainingCenter.save();

//       updatedRoomId = room._id;
//     }

//     // Preserve the number after "B" in the schedule name
//     const scheduleNameParts = existingSchedule.schedule_name.split("-");
//     const preservedNumber = scheduleNameParts[1]; // Extract "-B123-" part
//     const roleName = role_id
//       ? (await Role.findById(role_id)).role_name
//       : existingSchedule.role_id.role_name;

//     // Recalculate the yearmonth part
//     const year = startDate.getFullYear();
//     const month = String(startDate.getMonth() + 1).padStart(2, "0");
//     const updatedYearMonth = `${year}${month}`;

//     // Reconstruct the schedule name
//     const updatedScheduleName = `${updatedYearMonth}-${preservedNumber}-${roleName}`;

//     const updatedData = {
//       ...scheduleData,
//       role_id,
//       room_id: updatedRoomId, // Updated room ID
//       start_date: startDate,
//       end_date: endDate,
//       schedule_status: scheduleStatus,
//       schedule_name: updatedScheduleName,
//     };

//     const updatedSchedule = await Schedule.findByIdAndUpdate(id, updatedData, {
//       new: true,
//       runValidators: true,
//     }).populate("role_id", "role_name");

//     res.status(200).json(updatedSchedule);
//   } catch (error) {
//     console.error("Detailed Error:", {
//       message: error.message,
//       stack: error.stack,
//     });

//     res.status(500).json({
//       message: "Error updating schedule",
//       error: error.message,
//     });
//   }
// };

// exports.updateSchedule = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const updatedData = req.body;

//     if (!id) {
//       return res.status(400).json({ error: "Schedule ID is required." });
//     }

//     const { start_date, end_date, room_id } = updatedData;

//     if (!start_date || !end_date) {
//       return res.status(400).json({ error: "Start and End dates are required." });
//     }

//     if (!room_id || room_id.length === 0) {
//       return res.status(400).json({ error: "At least one room must be selected." });
//     }

//     // Validate room availability
//     const conflictingSchedules = await Schedule.find({
//       _id: { $ne: id },
//       room_id: { $in: room_id },
//       $or: [
//         { start_date: { $lte: new Date(end_date) }, end_date: { $gte: new Date(start_date) } },
//       ],
//     });

//     if (conflictingSchedules.length > 0) {
//       return res.status(400).json({
//         error: "One or more selected rooms are already booked during this date range.",
//         conflictingSchedules,
//       });
//     }

//     const updatedSchedule = await Schedule.findByIdAndUpdate(id, updatedData, {
//       new: true,
//     });

//     if (!updatedSchedule) {
//       return res.status(404).json({ error: "Schedule not found." });
//     }

//     res.json(updatedSchedule);
//   } catch (error) {
//     console.error("Error updating schedule:", error.message, error.stack);
//     res.status(500).json({ error: "Failed to update the schedule." });
//   }
// };
// exports.updateSchedule = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { start_date, end_date, role_id, room_id, roomDetails, ...scheduleData } = req.body;

//     if (!id) {
//       return res.status(400).json({ message: "Schedule ID is required." });
//     }

//     if (!start_date || !end_date) {
//       return res.status(400).json({ message: "Start date and End date are required." });
//     }

//     const startDate = new Date(start_date);
//     const endDate = new Date(end_date);
//     const currentDate = new Date();

//     if (startDate < currentDate) {
//       return res.status(400).json({ message: "Start date cannot be in the past." });
//     }

//     if (endDate < startDate) {
//       return res.status(400).json({ message: "End date cannot be earlier than Start date." });
//     }

//     // Determine schedule status
//     let scheduleStatus = "Upcoming";
//     if (currentDate > startDate && currentDate < endDate) {
//       scheduleStatus = "In Progress";
//     } else if (currentDate > endDate) {
//       scheduleStatus = "Completed";
//     }

//     // Validate and fetch the room based on `room_id` or `roomDetails`
//     let updatedRoomId = room_id;
//     if (roomDetails) {
//       const { locationName, buildingName, floorNumber, roomNumber } = roomDetails;

//       const trainingCenter = await TrainingCenter.findOne({ locationName });
//       if (!trainingCenter) {
//         return res.status(404).json({ message: "Training Center not found." });
//       }

//       const building = trainingCenter.buildings.find((b) => b.buildingName === buildingName);
//       if (!building) {
//         return res.status(404).json({ message: "Building not found." });
//       }

//       const floor = building.floors.find((f) => f.floorNumber === floorNumber);
//       if (!floor) {
//         return res.status(404).json({ message: "Floor not found." });
//       }

//       const room = floor.rooms.find((r) => r.roomNumber === roomNumber);
//       if (!room) {
//         return res.status(404).json({ message: "Room not found." });
//       }

//       if (!room.available) {
//         return res.status(400).json({ message: "Room is not available." });
//       }

//       room.available = false; // Update room availability
//       await trainingCenter.save();
//       updatedRoomId = room._id;
//     }

    
//     // Validate room availability if `room_id` is provided
//     if (updatedRoomId) {
//       const conflictingSchedules = await Schedule.find({
//         _id: { $ne: id },
//         room_id: updatedRoomId,
//         $or: [
//           { start_date: { $lte: endDate }, end_date: { $gte: startDate } },
//         ],
//       });
      

//       if (conflictingSchedules.length > 0) {
//         return res.status(400).json({
//           message: "The selected room is already booked during this date range.",
//           conflictingSchedules,
//         });
//       }
//     }

//     // Find the existing schedule for name preservation and other updates
//     const existingSchedule = await Schedule.findById(id).populate("role_id", "role_name");
//     if (!existingSchedule) {
//       return res.status(404).json({ message: "Schedule not found." });
//     }

  
//     // Reconstruct the schedule name
//     const scheduleNameParts = existingSchedule.schedule_name.split("-");
//     const preservedNumber = scheduleNameParts[1]; // Extract "-B123-" part
//     const roleName = role_id
//       ? (await Role.findById(role_id)).role_name
//       : existingSchedule.role_id.role_name;
//     const year = startDate.getFullYear();
//     const month = String(startDate.getMonth() + 1).padStart(2, "0");
//     const updatedYearMonth = `${year}${month}`;
//     const updatedScheduleName = `${updatedYearMonth}-${preservedNumber}-${roleName}`;

//     const updatedData = {
//       ...scheduleData,
//       role_id,
//       room_id: updatedRoomId,
//       start_date: startDate,
//       end_date: endDate,
//       schedule_status: scheduleStatus,
//       schedule_name: updatedScheduleName,
//     };

//     // Update the schedule in the database
//     const updatedSchedule = await Schedule.findByIdAndUpdate(id, updatedData, {
//       new: true,
//       runValidators: true,
//     }).populate("role_id", "role_name");

//     if (!updatedSchedule) {
//       return res.status(404).json({ message: "Schedule not found." });
//     }

//     res.status(200).json(updatedSchedule);
//   } catch (error) {
//     console.error("Error updating schedule:", error.message, error.stack);
//     res.status(500).json({ message: "Error updating schedule", error: error.message });
//   }
// };

exports.updateSchedule = async (req, res) => {
  try {
    const { id } = req.params;
    const { start_date, end_date, role_id, room_id, roomDetails, ...scheduleData } = req.body;

    if (!id) {
      return res.status(400).json({ message: "Schedule ID is required." });
    }

    const currentDate = new Date();
    const startDate = start_date ? new Date(start_date) : null;
    const endDate = end_date ? new Date(end_date) : null;

    if (startDate && endDate) {
      if (startDate < currentDate) {
        return res.status(400).json({ message: "Start date cannot be in the past." });
      }

      if (endDate < startDate) {
        return res.status(400).json({ message: "End date cannot be earlier than Start date." });
      }
    }

    // Determine schedule status
    let scheduleStatus = "Upcoming";
    if (startDate && currentDate > startDate && currentDate < endDate) {
      scheduleStatus = "In Progress";
    } else if (startDate && currentDate > endDate) {
      scheduleStatus = "Completed";
    }

    // Find the existing schedule for name preservation and other updates
    const existingSchedule = await Schedule.findById(id).populate("role_id", "role_name");
    if (!existingSchedule) {
      return res.status(404).json({ message: "Schedule not found." });
    }

    // Validate room conflicts
    if (room_id) {
      const conflictingSchedules = await Schedule.find({
        _id: { $ne: id }, // Exclude the current schedule
        room_id: room_id, // Check the same room
        $or: [
          { start_date: { $lte: endDate }, end_date: { $gte: startDate } }, // Overlapping date range
        ],
      });

      if (conflictingSchedules.length > 0) {
        return res.status(400).json({
          message: "The selected room is already reserved during the specified date range.",
          conflictingSchedules,
        });
      }
    }

    // Reconstruct the schedule name
    const scheduleNameParts = existingSchedule.schedule_name.split("-");
    const preservedNumber = scheduleNameParts[1]; // Extract "-B123-" part
    const roleName = role_id
      ? (await Role.findById(role_id)).role_name
      : existingSchedule.role_id.role_name;
    const year = startDate ? startDate.getFullYear() : existingSchedule.start_date.getFullYear();
    const month = startDate
      ? String(startDate.getMonth() + 1).padStart(2, "0")
      : String(existingSchedule.start_date.getMonth() + 1).padStart(2, "0");
    const updatedYearMonth = `${year}${month}`;
    const updatedScheduleName = `${updatedYearMonth}-${preservedNumber}-${roleName}`;

    // Construct updated data
    const updatedData = {
      ...scheduleData,
      role_id: role_id || existingSchedule.role_id,
      room_id: room_id || existingSchedule.room_id,
      start_date: startDate || existingSchedule.start_date,
      end_date: endDate || existingSchedule.end_date,
      schedule_status: scheduleStatus,
      schedule_name: updatedScheduleName,
    };

    // Update the schedule in the database
    const updatedSchedule = await Schedule.findByIdAndUpdate(id, updatedData, {
      new: true,
      runValidators: true,
    }).populate("role_id", "role_name");

    if (!updatedSchedule) {
      return res.status(404).json({ message: "Schedule not found." });
    }

    res.status(200).json(updatedSchedule);
  } catch (error) {
    console.error("Error updating schedule:", error.message, error.stack);
    res.status(500).json({ message: "Error updating schedule", error: error.message });
  }
};





exports.deleteSchedule = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedSchedule = await Schedule.findByIdAndDelete(id);
    if (!deletedSchedule) {
      return res.status(404).json({ message: "Schedule not found" });
    }
    res.status(200).json({ message: "Schedule deleted" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting schedule", error: error.message });
  }
};

exports.getScheduleInfo = async (req, res) => {
  try {
    const { id } = req.params;

    // Fetch schedule details with specific fields
    const schedule = await Schedule.findById(id, "training_type role_id");
    if (!schedule) {
      return res.status(404).json({ message: "Schedule not found." });
    }

    res.status(200).json(schedule);
  } catch (error) {
    console.error("Error fetching schedule:", error);
    res.status(500).json({ message: "Server error." });
  }
};

// Get filtered schedules (Upcoming and In Progress)
exports.getFilteredSchedules = async (req, res) => {
  try {
    const schedules = await Schedule.find({
      schedule_status: { $in: ["Upcoming", "In Progress"] },
    }).populate("role_id trainer_id room_id"); // Populate references if needed
    res.status(200).json(schedules);
  } catch (error) {
    console.error("Error fetching schedules:", error);
    res.status(500).json({ message: "Error fetching schedules", error });
  }
};
