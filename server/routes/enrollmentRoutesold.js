// routes/enrollmentRoutes.js
const express = require("express");
const router = express.Router();
const EnrollmentController = require("../controllers/EnrollmentController");

// Routes
router.post("/unenroll-trainees", EnrollmentController.unenrollTrainees); // Unenroll trainees
router.post("/", EnrollmentController.enrollTrainee); // Create or update an enrollment
router.patch("/:id", EnrollmentController.updateEnrollment); // Update an existing enrollment
router.delete("/:id", EnrollmentController.deleteEnrollment); // Delete an enrollment

// Fetch eligible trainees for a schedule
router.get("/:schedule_id/eligible-trainees", EnrollmentController.getEligibleTraineesForEnrollment);

// Fetch all enrollments for a specific schedule
// router.get("/:scheduleId", EnrollmentController.getEnrollmentsByScheduleId);

// Fetch a specific enrollment by ID
// router.get("/:id", EnrollmentController.getEnrollmentByEnrollmentId);

// Fetch enrolled trainees for a specific schedule
router.get("/enrolled-trainees/:schedule_id", EnrollmentController.getEnrolledTraineesByScheduleId);

module.exports = router;
