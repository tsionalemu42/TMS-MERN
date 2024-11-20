// routes/enrollmentRoutes.js
const express = require("express");
const router = express.Router();
const EnrollmentController = require("../controllers/EnrollmentController");

// Routes
router.post("/", EnrollmentController.createEnrollment);
//router.get("/", EnrollmentController.getAllEnrollments);
router.patch("/:id", EnrollmentController.updateEnrollment);
router.delete("/:id", EnrollmentController.deleteEnrollment);
router.get(
  "/:schedule_id/eligible-trainees",
  EnrollmentController.getEligibleTraineesForEnrollment
);
router.get("/:schedule_id", EnrollmentController.getEnrollmentsBySchedule);
router.get("/:id", EnrollmentController.getEnrollmentById);

module.exports = router;
