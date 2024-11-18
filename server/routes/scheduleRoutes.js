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

module.exports = router;
