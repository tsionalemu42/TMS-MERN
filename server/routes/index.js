// routes/index.js
const express = require("express");
const router = express.Router();
const organizationRoutes = require("./organizationRoutes");
const moduleRoutes = require("./moduleRoutes");
const roleRoutes = require("./roleRoutes");
const traineeRoutes = require("./traineeRoutes");
const trainerRoutes = require("./trainerRoutes");
const requestRoutes = require("./requestRoutes");
const scheduleRoutes = require("./scheduleRoutes");
const enrollmentRoutes = require("./enrollmentRoutes");
const locationRoutes = require("./locationRoutes");
const roomRoutes = require("./roomRoutes");
const trainingCenterRoutes = require("./trainingCenterRoutes");
const reports = require("../reports/reportRoutes");
const authRoutes = require("./authRoutes");
const certificateRoutes = require("./certificateRoutes");

// Using routes
router.use("/organizations", organizationRoutes);
router.use("/modules", moduleRoutes);
router.use("/roles", roleRoutes);
router.use("/trainees", traineeRoutes);
router.use("/trainers", trainerRoutes);
router.use("/requests", requestRoutes);
router.use("/schedules", scheduleRoutes);
router.use("/enrollments", enrollmentRoutes);
router.use("/locations", locationRoutes);
router.use("/rooms", roomRoutes);
router.use("/trainingCenters", trainingCenterRoutes);
router.use("/reports", reports);
router.use("/certificate", certificateRoutes);

//router.use("/api", reports);

router.use("/auth", authRoutes);

module.exports = router;
