// routes/enrollmentRoutes.js
const express = require("express");
const router = express.Router();
const EnrollmentController = require("../controllers/EnrollmentController");

// Routes
router.post("/", EnrollmentController.createEnrollment);
router.get("/", EnrollmentController.getAllEnrollments);
router.get("/:id", EnrollmentController.getEnrollmentById);
router.put("/:id", EnrollmentController.updateEnrollment);
router.delete("/:id", EnrollmentController.deleteEnrollment);

module.exports = router;
