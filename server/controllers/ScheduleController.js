const Schedule = require("../models/Schedule");
const TrainingCenter = require("../models/TrainingCenter");
const Enrollment = require("../models/Enrollment");
// Create a new schedule
exports.createSchedule = async (req, res) => {
  try {
    const { start_date, end_date, room_id, ...scheduleData } = req.body;

    // Get the current date
    const currentDate = new Date();

    // Automatically set schedule_status based on the dates
    let scheduleStatus = "Upcoming"; // Default status is Upcoming

    if (
      currentDate > new Date(start_date) &&
      currentDate < new Date(end_date)
    ) {
      scheduleStatus = "In Progress"; // If the current date is between start and end date
    } else if (currentDate > new Date(end_date)) {
      scheduleStatus = "Completed"; // If the current date is after the end date
    }

    // Verify that the room_id exists in TrainingCenter
    const trainingCenter = await TrainingCenter.findOne({
      "buildings.floors.rooms._id": room_id,
    });
    if (!trainingCenter) {
      return res
        .status(404)
        .json({ message: "Room not found in any training center" });
    }

    // Create a new schedule with the room_id reference and schedule status
    const newSchedule = new Schedule({
      ...scheduleData,
      room_id,
      start_date: new Date(start_date),
      end_date: new Date(end_date),
      schedule_status: scheduleStatus, // Automatically set schedule_status
    });

    await newSchedule.save();
    res.status(201).json(newSchedule);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating schedule", error: error.message });
  }
};

exports.getAllSchedules = async (req, res) => {
  try {
    const schedules = await Schedule.find()
      .populate("role_id", "role_name") // Populates role_id with role_name
      .populate({
        path: "trainer_id", // Populates trainer details
        select: "first_name middle_name last_name", // Fetch these fields
      })
      .populate({
        path: "room_id", // Populates room details (Training Center, Building, Floor, Room)
        populate: [
          {
            path: "training_center",
            select: "locationName",
          },
          {
            path: "building",
            select: "buildingName",
            populate: {
              path: "floors",
              select: "floorNumber",
              populate: {
                path: "rooms",
                select: "roomNumber",
              },
            },
          },
        ],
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
    const schedule = await Schedule.findById(id);
    if (!schedule) {
      return res.status(404).json({ message: "Schedule not found" });
    }
    res.status(200).json(schedule);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching schedule", error: error.message });
  }
};

// Update a schedule
exports.updateSchedule = async (req, res) => {
  try {
    const { id } = req.params;
    const { start_date, end_date, room_id, ...scheduleData } = req.body;

    // Get the current date
    const currentDate = new Date();

    // Automatically set schedule_status based on the dates
    let scheduleStatus = "Upcoming"; // Default status is Upcoming

    if (
      currentDate > new Date(start_date) &&
      currentDate < new Date(end_date)
    ) {
      scheduleStatus = "In Progress"; // If the current date is between start and end date
    } else if (currentDate > new Date(end_date)) {
      scheduleStatus = "Completed"; // If the current date is after the end date
    }

    // If room_id is provided, verify that the room exists in the TrainingCenter
    if (room_id) {
      const trainingCenter = await TrainingCenter.findOne({
        "buildings.floors.rooms._id": room_id,
      });
      if (!trainingCenter) {
        return res
          .status(404)
          .json({ message: "Room not found in any training center" });
      }
    }

    // Update the schedule with the calculated status and room_id reference
    const updatedSchedule = await Schedule.findByIdAndUpdate(
      id,
      {
        ...scheduleData,
        room_id,
        start_date: new Date(start_date),
        end_date: new Date(end_date),
        schedule_status: scheduleStatus, // Automatically set schedule_status
      },
      { new: true, runValidators: true }
    );

    if (!updatedSchedule) {
      return res.status(404).json({ message: "Schedule not found" });
    }
    res.status(200).json(updatedSchedule);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating schedule", error: error.message });
  }
};

// Delete a schedule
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
// exports.getFilteredSchedules = async (req, res) => {
//   try {
//     const schedules = await Schedule.find({
//       schedule_status: { $in: ["Upcoming", "In Progress"] },
//     }).populate("role_id trainer_id room_id"); // Populate references if needed
//     res.status(200).json(schedules);
//   } catch (error) {
//     console.error("Error fetching schedules:", error);
//     res.status(500).json({ message: "Error fetching schedules", error });
//   }
// };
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
