const mongoose = require("mongoose");
const Schedule = require("../models/Schedule");
const TrainingCenter = require("../models/TrainingCenter");
const Role = require("../models/Role");
const Enrollment = require("../models/Enrollment");
const Counter = require("../models/Counter");
const cron = require("node-cron");


exports.createSchedule = async (req, res) => {
  try {
    const { start_date_ec, end_date_ec, start_date_gc, end_date_gc, trainer_id, room_id, forceSave, ...scheduleData } = req.body;

    // Validate input
    if (!start_date_gc || !end_date_gc || isNaN(new Date(start_date_gc)) || isNaN(new Date(end_date_gc))) {
      return res.status(400).json({ message: "Invalid or missing start_date or end_date" });
    }

    if (!room_id) {
      return res.status(400).json({ message: "room_id is required" });
    }

    // Automatically set schedule_status
    const currentDate = new Date();
    let scheduleStatus = "Upcoming";
    if (currentDate > new Date(start_date_gc) && currentDate < new Date(end_date_gc)) {
      scheduleStatus = "In Progress";
    } else if (currentDate > new Date(end_date_gc)) {
      scheduleStatus = "Completed";
    }

    // Check for conflicts if not forced
    if (!forceSave) {
      const conflictingSchedules = await Schedule.find({
        trainer_id: { $in: trainer_id },
        $or: [
          {
            start_date_gc: { $lte: new Date(end_date_gc) },
            end_date_gc: { $gte: new Date(start_date_gc) },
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
      start_date_ec,
      end_date_ec,
      start_date_gc: new Date(start_date_gc),
      end_date_gc: new Date(end_date_gc),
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

    res
      .status(500)
      .json({ message: "Error fetching schedules", error: error.message });
  }
};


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


exports.getAvailableRooms = async (req, res) => {
  try {
    const { start_date_ec, end_date_ec, start_date_gc, end_date_gc, schedule_id } = req.query;

    if (!start_date_gc || !end_date_gc) {
      return res.status(400).json({ error: "Start date and end date are required." });
    }

    const startDateGc = new Date(start_date_gc);
    const endDateGc = new Date(end_date_gc);

    // Fetch all room IDs already booked in the given date range
    const conflictingSchedules = await Schedule.find({
      _id: { $ne: schedule_id }, // Exclude the current schedule if editing
      $or: [
        { start_date_gc: { $lte: endDateGc }, end_date_gc: { $gte: startDateGc } }, // Overlapping date range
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


exports.updateSchedule = async (req, res) => {
  try {
    const { id } = req.params;

 //   const { start_date, end_date, role_id, room_id, trainer_id, roomDetails,forceSave, ...scheduleData } = req.body;

    const { start_date_ec, end_date_ec, start_date_gc, end_date_gc, role_id, room_id, roomDetails, ...scheduleData } = req.body;


    if (!id) {
      return res.status(400).json({ message: "Schedule ID is required." });
    }

    const currentDateGc = new Date();
    const startDateGc = start_date_gc ? new Date(start_date_gc) : null;
    const endDateGc = end_date_gc ? new Date(end_date_gc) : null;

    if (startDateGc && endDateGc) {
      if (startDateGc < currentDateGc) {
        return res.status(400).json({ message: "Start date cannot be in the past." });
      }

      if (endDateGc < startDateGc) {
        return res.status(400).json({ message: "End date cannot be earlier than Start date." });
      }
    }

    // Determine schedule status
    let scheduleStatus = "Upcoming";

    if (startDateGc && currentDateGc > startDateGc && currentDateGc < endDateGc) {
      scheduleStatus = "In Progress";
    } else if (startDateGc && currentDateGc > endDateGc) {
      scheduleStatus = "Completed";

//     if (startDate && endDate) {
//       if (currentDate < startDate) {
//         scheduleStatus = "Upcoming";
//       } else if (currentDate >= startDate && currentDate <= endDate) {
//         scheduleStatus = "In Progress";
//       } else if (currentDate > endDate) {
//         scheduleStatus = "Completed";
//       }

//     }
    
    // Find the existing schedule for name preservation and other updates
    const existingSchedule = await Schedule.findById(id).populate("role_id", "role_name");
    if (!existingSchedule) {
      return res.status(404).json({ message: "Schedule not found." });
    }
 // Trainer Assignment Conflict Check (Only Inform, Don't Block Update)
 let conflictingTrainerNames = [];
 if (!forceSave && trainer_id) {
  const conflictingSchedules = await Schedule.find({
    _id: { $ne: id }, // Exclude the current schedule being updated
    trainer_id: { $in: trainer_id }, // Check if any of the trainers are assigned
    $or: [
      { start_date: { $lte: endDate }, end_date: { $gte: startDate } }, // Overlapping date range
    ],
  }).populate("trainer_id");

  conflictingTrainerNames = conflictingSchedules
    .flatMap(schedule => schedule.trainer_id)
    .filter(trainer => trainer_id.includes(trainer._id.toString()))
    .map(trainer => trainer.first_name.en);

  // if (conflictingTrainerNames.length > 0) {
  //   return res.status(200).json({
  //     message: `Warning: The following trainers are already assigned in the selected date range: ${conflictingTrainerNames.join(
  //       ", "
  //     )}.`,
  //     conflicting: true,
  //     conflictingTrainers: conflictingTrainerNames,
  //   });
  // }
}



    // Validate room conflicts
    if (room_id) {
      const conflictingSchedules = await Schedule.find({
        _id: { $ne: id }, // Exclude the current schedule
        room_id: room_id, // Check the same room
        $or: [
          { start_date_gc: { $lte: endDateGc }, end_date_gc: { $gte: startDateGc } }, // Overlapping date range
        ],
      });

      if (conflictingSchedules.length > 0) {
        return res.status(400).json({
          message: "The selected room is already reserved during the specified date range266.",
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
    const year = startDateGc ? startDateGc.getFullYear() : existingSchedule.start_date_gc.getFullYear();
    const month = startDateGc
      ? String(startDateGc.getMonth() + 1).padStart(2, "0")
      : String(existingSchedule.start_date_gc.getMonth() + 1).padStart(2, "0");
    const updatedYearMonth = `${year}${month}`;
    const updatedScheduleName = `${updatedYearMonth}-${preservedNumber}-${roleName}`;

    // Construct updated data
    const updatedData = {
      ...scheduleData,
      role_id: role_id || existingSchedule.role_id,
      room_id: room_id || existingSchedule.room_id,

      trainer_id: trainer_id || existingSchedule.trainer_id,  // Ensure trainer_id is updated
//       start_date: startDate || existingSchedule.start_date,
//       end_date: endDate || existingSchedule.end_date,

      start_date_ec: start_date_ec || existingSchedule.start_date_ec,
      end_date_ec: end_date_ec || existingSchedule.end_date_ec,
      start_date_gc: startDateGc || existingSchedule.start_date_gc,
      end_date_gc: endDateGc || existingSchedule.end_date_gc,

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
    res.status(200).json({
      schedule: updatedSchedule,
      warning: conflictingTrainerNames.length > 0 ? `Warning: The following trainers are already assigned in the selected date range: ${conflictingTrainerNames.join(", ")}.`
        : null,})


    //res.status(200).json(updatedSchedule);
  } }catch (error) {
    console.error("Error updating schedule:", error.message, error.stack);
    res.status(500).json({ message: "Error updating schedule", error: error.message });
  };

exports.updateScheduleStatus = async (req, res) => {
  try {
    const { id } = req.params; // Get schedule ID from URL (if provided)
    const { schedule_status } = req.body; // Get new status from request body
    const currentDate = new Date();

    if (id) {
      // If an ID is provided, update only that specific schedule
      const updatedSchedule = await Schedule.findByIdAndUpdate(
        id,
        { schedule_status },
        { new: true }
      );

      if (!updatedSchedule) {
        return res.status(404).json({ error: "Schedule not found" });
      }

      return res.json({ message: "Schedule status updated", updatedSchedule });
    }

    // If no ID is provided, perform bulk updates for all schedules
    await Schedule.updateMany(
      { start_date: { $lte: currentDate }, end_date: { $gte: currentDate } },
      { $set: { schedule_status: "In Progress" } }
    );

    await Schedule.updateMany(
      { end_date: { $lt: currentDate } },
      { $set: { schedule_status: "Completed" } }
    );

    await Schedule.updateMany(
      { start_date: { $gt: currentDate } },
      { $set: { schedule_status: "Upcoming" } }
    );

    console.log("Schedule statuses updated.");
    res.json({ message: "All schedules updated successfully" });

  } catch (error) {
    console.error("Error updating schedule statuses:", error);
    res.status(500).json({ error: "Internal server error" });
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


exports.getFilteredSchedules = async (req, res) => {
  try {
    // Fetch "Upcoming" and "In Progress" schedules
    const upcomingAndInProgressSchedules = await Schedule.find({
      schedule_status: { $in: ["Upcoming", "In Progress"] },
    }).populate("role_id trainer_id room_id");

    // Fetch "Completed" schedules where enrollment is not approved
    const completedSchedules = await Schedule.find({
      schedule_status: "Completed",
    }).populate("role_id trainer_id room_id");

    const unapprovedCompletedSchedules = await Promise.all(
      completedSchedules.map(async (schedule) => {
        const enrollment = await Enrollment.findOne({
          schedule_id: schedule._id,
        });

        // Include "Completed" schedules only if enrollment is not approved
        if (enrollment && !enrollment.approved) {
          return schedule;
        }
        return null; // Exclude schedules where enrollment is approved
      })
    );

    // Filter out null values (approved enrollments)
    const filteredCompletedSchedules = unapprovedCompletedSchedules.filter(
      (schedule) => schedule !== null
    );

    // Combine all filtered schedules
    const filteredSchedules = [
      ...upcomingAndInProgressSchedules,
      ...filteredCompletedSchedules,
    ];

    res.status(200).json(filteredSchedules);
  } catch (error) {
    console.error("Error fetching schedules:", error);
    res.status(500).json({ message: "Error fetching schedules", error });
  }
};


exports.countActiveSessions = async (req, res) => {
  try {
    const currentDateStart = new Date();
    currentDateStart.setHours(0, 0, 0, 0);

    const currentDateEnd = new Date();
    currentDateEnd.setHours(23, 59, 59, 999);

    count = await Schedule.countDocuments({
      start_date_gc: { $lte: currentDateEnd },
      end_date_gc: {$gte: currentDateStart},
    });
    res.status(200).json({ count });
  }catch (error) {
    console.error('Error counting active sessions from schedule controller:', error);
    res.status(500).json({
      success: false,
      message: 'An error occured while counting active sessions from schedule controller.',
      error: error.message,
    });
  }
};

exports.countActiveRooms = async (req, res) => {
  try {
    const currentDateStart = new Date();
    currentDateStart.setHours(0, 0, 0, 0);

    const currentDateEnd = new Date();
    currentDateEnd.setHours(23, 59, 59, 999);

    const result = await Schedule.aggregate([
      {
        $match: {
          start_date_gc: { $lte: currentDateEnd},
          end_date_gc: {$gte: currentDateStart}
        }
      },
      {
        $group: {
          _id: "$room_id"  // Group by unique room_id
        }
      },
      {
        $count: "totalDistinctRooms"  // Count the number of unique groups
      }
    ]);

    // Extracting count result
    const count = result.length > 0 ? result[0].totalDistinctRooms : 0;
    res.status(200).json({ count });
  }catch (error) {
    console.error('Error counting active rooms from schedule controller:', error);
    res.status(500).json({
      success: false,
      message: 'An error occured while counting active sessions from schedule controller.',
      error: error.message,
    });
  }
};


exports.get5YearSessionCount = async (req, res) => {
  try {
    const currentYear = new Date().getFullYear();
    const fiveYearsAgo = currentYear - 5;

    const result = await Schedule.aggregate([
      {
        $match: {
          start_date_gc: {
            $gte: new Date(`${fiveYearsAgo}-01-01`),
            $lte: new Date(`${currentYear}-12-31`),
          },
        },
      },
      {
        $group: {
          _id: { $year: "$start_date_gc" }, // Group by the year of start_date
          count: { $sum: 1 }, // Count the number of schedules
        },
      },
      {
        $sort: { _id: 1 }, // Sort by year
      },
      {
        $project: {
          year: "$_id",
          count: 1,
          _id: 0,
        },
      },
    ]);
    // const result = [
    //   { year: 2019, count: 24 },
    //   { year: 2020, count: 27 },
    //   { year: 2021, count: 18 },
    //   { year: 2022, count: 15 },
    //   { year: 2023, count: 8 },
    // ];

    // Handle the case where no schedules are found
    if (result.length === 0) {
      return res.json({ success: true, data: [] });
    }


    res.status(200).json({ 
      success: true, 
      title: "Past 5 Years Status",
      legend: "Total Sessions",
      data: result ,
    });
  } catch (error) {
    console.error("Error fetching session counts from schedule controller:", error);
    res.status(500).json({ 
      success: false, 
      message: "An error occured while fetching past 5 years status from schedule controller",
      error: error.message, 
    });
  }
};
