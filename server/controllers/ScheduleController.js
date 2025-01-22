const Schedule = require("../models/Schedule");
const TrainingCenter = require("../models/TrainingCenter");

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

// Get all schedules
// exports.getAllSchedules = async (req, res) => {
//   try {
//     const schedules = await Schedule.find();
//     res.status(200).json(schedules);
//   } catch (error) {
//     res
//       .status(500)
//       .json({ message: "Error fetching schedules", error: error.message });
//   }
// };

// Get a single schedule by ID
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
    res.status(500).json({ message: "Error fetching schedules", error: error.message });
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

    const resultold = await Schedule.aggregate([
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
    const result = [
      { year: 2019, count: 24 },
      { year: 2020, count: 27 },
      { year: 2021, count: 18 },
      { year: 2022, count: 15 },
      { year: 2023, count: 8 },
    ];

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
