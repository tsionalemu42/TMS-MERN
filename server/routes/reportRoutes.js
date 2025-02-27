// // const express = require("express");
// // const { generateReport } = require("../controllers/ReportController");
// // const router = express.Router();

// // router.get("/", generateReport);
// // router.get("/", consolidateReport);

// // module.exports = router;

// const express = require("express");
// const ReportController = require("../controllers/ReportController");

// // Example of importing the controller

// const router = express.Router();

// router.get("/generateReport", ReportController.generateReport);
// //router.get("/generateConsolidatedReportByPB", ReportController.generateConsolidatedReportByPB);
// //router.get("/consolidateReport", ReportController.consolidateReport);
// router.get("/report", ReportController.generateReport2);

// router.get("/report-data", ReportController.generateConsolidatedReport);
// module.exports = router;

const express = require("express");
const ReportController = require("../controllers/ReportController");

const router = express.Router();

// ✅ Ensure this matches your frontend request
router.get("/reportbyorg", ReportController.generateReport2);

router.get("/report-data", ReportController.generateConsolidatedReport);
router.get("/trained-list", ReportController.getTrainedListReport);

router.get(
  "/enrolled-report/:scheduleId",
  ReportController.getEnrolledTraineesReport
);
module.exports = router;
