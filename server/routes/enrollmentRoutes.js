// routes/enrollmentRoutes.js
const express = require("express");
const router = express.Router();
const EnrollmentController = require("../controllers/EnrollmentController");

// Routes
//router.post("/", EnrollmentController.createEnrollment);
router.post("/", EnrollmentController.createOrUpdateEnrollment);

//router.get("/", EnrollmentController.getAllEnrollments);
router.patch("/:id", EnrollmentController.updateEnrollment);
router.delete("/:id", EnrollmentController.deleteEnrollment);
router.get(
  "/:schedule_id/eligible-trainees",
  EnrollmentController.getEligibleTraineesForEnrollment
);
router.get("/:schedule_id", EnrollmentController.getEnrollmentsBySchedule);
router.get("/:id", EnrollmentController.getEnrollmentById);

//router.get("/enrolled", EnrollmentController.getEnrolledTrainees); // Fetch enrolled trainees
router.get("/enrolled/:scheduleId", EnrollmentController.getEnrolledTrainees);

router.post("/unenroll", EnrollmentController.unenrollTrainees); // Unenroll trainees
//router.get('/unenrolled/:id', unenrollTrainees);

router.post("/update-status", EnrollmentController.updateTraineeStatus);
router.post("/approve-status", EnrollmentController.approveEnrollment);
router.get("/attendance/:scheduleId", EnrollmentController.getAttendanceSheet);
router.get(
  "/check-schedule/:scheduleId",
  EnrollmentController.checkScheduleOccupied
);

module.exports = router;
