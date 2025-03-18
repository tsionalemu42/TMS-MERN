// routes/scheduleRoutes.js
const express = require("express");
const router = express.Router();
const ScheduleController = require("../controllers/ScheduleController");

// Routes
router.post("/", ScheduleController.createSchedule);
router.get("/", ScheduleController.getAllSchedules);
router.get("/count", ScheduleController.getScheduleCount); // For the count endpoint

// Fetch the next schedule number
router.get("/nextNumber", ScheduleController.getNextScheduleNumber);
//router.get("/schedules/available-rooms", ScheduleController.getAvailableRooms); // The endpoint should match your API call
router.get("/available-rooms", ScheduleController.getAvailableRooms);
router.get(
  "/start-complete",
  ScheduleController.getStartedAndCompletedSchedules
);
router.get("/:id", ScheduleController.getScheduleById);

// Add a new schedule (increments the counter)
//router.post('/add', ScheduleController.addSchedule);
//router.get('/rooms/availability', ScheduleController.getRoomAvailability);
//router.get('/trainers/availability', ScheduleController.getTrainersAvailability);
router.patch("/:id", ScheduleController.updateSchedule);
//router.patch("/:id", ScheduleController.updateScheduleStatus);

router.delete("/:id", ScheduleController.deleteSchedule);
router.get("/info/:id", ScheduleController.getScheduleInfo);
router.get("/filtered/ready", ScheduleController.getFilteredSchedules);

router.get(
  "/dashboard/active-sessions",
  ScheduleController.countActiveSessions
);
router.get("/dashboard/active-rooms", ScheduleController.countActiveRooms);
router.get("/dashboard/yearly-status", ScheduleController.get5YearSessionCount);

module.exports = router;
