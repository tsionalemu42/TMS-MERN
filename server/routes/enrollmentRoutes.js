// routes/enrollmentRoutes.js
const express = require("express");
const router = express.Router();
const EnrollmentController = require("../controllers/EnrollmentController");
const { authMiddleware } = require("../middleware/authMiddleware");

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

router.get(
  "/allcompleted-trainee",
  EnrollmentController.getAllCompletedTrainees
);
router.get("/years", EnrollmentController.getUniqueYears);
router.get(
  "/allcompleted-trainee/:year",
  EnrollmentController.getCompletedTraineesNotIssuedByYear
);
router.post(
  "/issued-trainees",
  authMiddleware,
  EnrollmentController.issuedTrainee
);
router.get(
  "/issued-trainees/:year",
  authMiddleware,
  EnrollmentController.getIssuedTraineesByApprover
);
router.post(
  "/unissued-trainees",
  authMiddleware,
  EnrollmentController.unIssuedTrainee
);

router.get("/:schedule_id", EnrollmentController.getEnrollmentsBySchedule);
router.get("/:id", EnrollmentController.getEnrollmentById);
router.get("/by-schedule/:scheduleId", EnrollmentController.getEnrollmentsBySchedule2);


//router.get("/enrolled", EnrollmentController.getEnrolledTrainees); // Fetch enrolled trainees
router.get("/enrolled/:scheduleId", EnrollmentController.getEnrolledTrainees);

router.get(
  "/enrolled-report/:scheduleId",
  EnrollmentController.getEnrolledTraineesReport
);

router.post("/unenroll", EnrollmentController.unenrollTrainees); // Unenroll trainees
//router.get('/unenrolled/:id', unenrollTrainees);

router.get(
  "/dashboard/active-trainees",
  EnrollmentController.countActiveTrainees
);
router.get(
  "/dashboard/yearly-status",
  EnrollmentController.get5YearTraineeCount
);
router.get(
  "/dashboard/current-year-status",
  EnrollmentController.getCurrentYearProgress
);
router.get(
  "/dashboard/all-trainees-by-role",
  EnrollmentController.getAllTraineesByRole
);
router.get(
  "/dashboard/current-trainees-by-role",
  EnrollmentController.getCurrentYearTraineesByRole
);

router.post("/update-status", EnrollmentController.updateTraineeStatus);
router.post("/approve-status", EnrollmentController.approveEnrollment);
router.get("/attendance/:scheduleId", EnrollmentController.getAttendanceSheet);
router.get(
  "/check-schedule/:scheduleId",
  EnrollmentController.checkScheduleOccupied
);

router.get("/isApproved/:scheduleId", EnrollmentController.isApproved);

// enrollmentRoutes.js
router.get(
  "/completed-trainee/:scheduleId",
  EnrollmentController.getCompletedTrainees
);

// Route to generate training announcement letter for enrolled trainees

module.exports = router;
