const express = require("express");
const router = express.Router();
const certificateController = require("../controllers/CertificateController");

// Specific routes first:
router.get(
  "/schedule/:scheduleId",
  certificateController.getCertificatesBySchedule
);
router.get("/pdf/:traineeId", certificateController.generateCertificatePDF);
router.get("/:traineeId", certificateController.generateCertificate);

//router.get("/certificate/:traineeId", certificateController.generateCertificate);

// Generic route last:
router.get("/:traineeId", certificateController.getCertificateByTrainee);

module.exports = router;
