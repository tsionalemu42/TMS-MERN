const mongoose = require("mongoose");
const Schedule = require("../models/Schedule");
const TrainingCenter = require("../models/TrainingCenter");
const Role = require("../models/Role");
const Enrollment = require("../models/Enrollment");
const Counter = require("../models/Counter");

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
    if (startDate && endDate) {
      if (currentDate < startDate) {
        scheduleStatus = "Upcoming";
      } else if (currentDate >= startDate && currentDate <= endDate) {
        scheduleStatus = "In Progress";
      } else if (currentDate > endDate) {
        scheduleStatus = "Completed";
      }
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
      start_date: { $lte: currentDateEnd },
      end_date: {$gte: currentDateStart},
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
          start_date: { $lte: currentDateEnd},
          end_date: {$gte: currentDateStart}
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
          start_date: {
            $gte: new Date(`${fiveYearsAgo}-01-01`),
            $lte: new Date(`${currentYear}-12-31`),
          },
        },
      },
      {
        $group: {
          _id: { $year: "$start_date" }, // Group by the year of start_date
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
