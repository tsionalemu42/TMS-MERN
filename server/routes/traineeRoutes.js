const express = require("express");
const router = express.Router();
const {
  createTrainee,
  createOrUpdateTrainee,
  getAllTrainees,
  getTraineeById,
  updateTrainee,
  deleteTrainee,
  addResponsibilityToTrainee,
  updateResponsibility,
  deleteResponsibility,
  getTraineesBySchedule,
  getTraineeByPhone,
  countTotalTrainees,
  getTopOrganizations,
} = require("../controllers/TraineeController");

// Routes for Trainee Management
router.post("/", createTrainee); // To create a new trainee
//router.post("/", createOrUpdateTrainee);

router.get("/", getAllTrainees); // To fetch all trainees
router.get("/:traineeId", getTraineeById); // To get a specific trainee by ID
//router.get("/:phone/schedules", getTraineesBySchedule);
router.get("/phone/:phone/schedules", getTraineesBySchedule);
router.get("/phone/:phone", getTraineeByPhone);

router.patch("/:traineeId", updateTrainee); // To update a trainee
router.delete("/:traineeId", deleteTrainee); // To delete a trainee

// Routes for Responsibility Management
router.post("/:traineeId/add-responsibility", addResponsibilityToTrainee); // To add responsibility to a trainee
router.patch("/:traineeId/job-detail/:jobDetailId", updateResponsibility); // To update responsibility for a trainee
router.delete("/:traineeId/job-detail/:jobDetailId", deleteResponsibility); // To delete a responsibility from a trainee

router.get("/dashboard/total-trainees", countTotalTrainees);
router.get("/dashboard/top-organizations", getTopOrganizations);
module.exports = router;
