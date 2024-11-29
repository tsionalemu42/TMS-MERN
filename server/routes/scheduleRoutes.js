// routes/scheduleRoutes.js
const express = require("express");
const router = express.Router();
const ScheduleController = require("../controllers/ScheduleController");

// Routes
router.post("/", ScheduleController.createSchedule);
router.get("/", ScheduleController.getAllSchedules);
router.get("/:id", ScheduleController.getScheduleById);
router.patch("/:id", ScheduleController.updateSchedule);
router.delete("/:id", ScheduleController.deleteSchedule);
router.get("/info/:id", ScheduleController.getScheduleInfo);
router.get("/filtered/ready", ScheduleController.getFilteredSchedules);

module.exports = router;
