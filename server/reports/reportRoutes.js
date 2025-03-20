const express = require("express");
const path = require("path");
const ejs = require("ejs");
const generatePDF = require("../utils/pdfGenerator")

const { 
  getAllOrganizations, 
  getAllRoles, 
  getUniqueYears, 
  getUpcomingSchedules, 
  getTrainingsReportData, 
  getConsolidatedReportData,
  getDetailedConsolidatedReportData,

} = require("./reportController");

const router = express.Router();

router.get("/organizations", getAllOrganizations);
router.get("/roles", getAllRoles);
router.get("/years", getUniqueYears);
router.get("/upcoming-schedules", getUpcomingSchedules);
router.post('/trainings-report', async (req, res) => {
    try {
      const reportData = await getTrainingsReportData(req.body);
      res.json(reportData);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

router.post('/consolidated-report', async (req, res) => {
  try {
    const reportData = await getConsolidatedReportData(req.body);
    res.json(reportData);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/detailed-consolidated-report', async (req, res) => {
  try {
    const reportData = await getDetailedConsolidatedReportData(req.body);
    res.json(reportData);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
    
// PDF Generation Endpoint using EJS
router.post("/trainings-report/pdf", async (req, res) => {
  // Expect criteria in the request body (e.g., selectedOrgs, selectedRoles, etc.)
  const criteria = req.body;
  const templatePathOld = path.join(__dirname, "templates", "report-template.ejs");
  const templatePath = path.join(__dirname, "views", "templates", "training-report.ejs");

  try {
    // Fetch report data from MongoDB based on criteria
    const reportData = await getTrainingsReportData(criteria);
    // console.log(reportData);
    if (reportData.message) {
      return res.json({ message: reportData.message });
    }
    
    // Render the EJS template with dynamic report data
    const reportHtml = await ejs.renderFile(templatePath, {
      // reportHeader: reportData.reportHeader,
      headerInfo: reportData.headerInfo,
      headerLabels: reportData.headerLabels,
      data: reportData.data,
      groups: reportData.groups,
      printTimestamp: new Date().toLocaleString(),
      reportUrl: req.headers.referer || "",
    });


    // Then, render the main layout with the reportHtml injected as the body
    const layoutPath = path.join(__dirname, "views", "layouts", "main.ejs");
    const fullHtml = await ejs.renderFile(layoutPath, {
      // reportHeader: reportData.reportHeader,
      headerInfo: reportData.headerInfo,
      headerLabels: reportData.headerLabels,
      body: reportHtml
    });

    // console.log(htmlContent); // Log the path to ensure it's correct

    // Call the reusable function
    const pdfBuffer = await generatePDF(fullHtml, req);

    // Send the generated PDF as response
    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="report.pdf"',
      "Content-Length": pdfBuffer.length,
    });
    res.send(pdfBuffer);
  } catch (error) {
    console.error("Error generating PDF:", error);
    res.status(500).send("Error generating PDF");
  }
});

// PDF Generation Endpoint using EJS
router.post("/consolidated-report/pdf", async (req, res) => {
  // Expect criteria in the request body (e.g., selectedOrgs, selectedRoles, etc.)
  const criteria = req.body;
  const templatePath = path.join(__dirname, "views", "templates", "consolidated-report.ejs");

  try {
    // Fetch report data from MongoDB based on criteria
    const reportData = await getConsolidatedReportData(criteria);

    console.log("reportData");
    console.log(reportData);

    if (reportData.message) {
      return res.json({ message: reportData.message });
    }
    
    // Render the EJS template with dynamic report data
    const reportHtml = await ejs.renderFile(templatePath, {
      // reportHeader: reportData.reportHeader,
      headerInfo: reportData.headerInfo,
      headerLabels: reportData.headerLabels,
      data: reportData.data,
      roles: reportData.roles,
      printTimestamp: new Date().toLocaleString(),
      reportUrl: req.headers.referer || "",
    });


    // Then, render the main layout with the reportHtml injected as the body
    const layoutPath = path.join(__dirname, "views", "layouts", "main.ejs");
    const fullHtml = await ejs.renderFile(layoutPath, {
      // reportHeader: reportData.reportHeader,
      headerInfo: reportData.headerInfo,
      headerLabels: reportData.headerLabels,
      body: reportHtml,
      roles: reportData.roles,
    });

    // console.log(reportData); // Log the path to ensure it's correct

    // Call the reusable function
    const pdfBuffer = await generatePDF(fullHtml, req, { landscape: true });

    // Send the generated PDF as response
    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="report.pdf"',
      "Content-Length": pdfBuffer.length,
    });
    res.send(pdfBuffer);
  } catch (error) {
    console.error("Error generating PDF:", error);
    res.status(500).send("Error generating PDF");
  }
});


// PDF Generation Endpoint using EJS
router.post("/detailed-consolidated-report/pdf", async (req, res) => {
  // Expect criteria in the request body (e.g., selectedOrgs, selectedRoles, etc.)
  const criteria = req.body;
  const templatePath = path.join(__dirname, "views", "templates", "detailed-consolidated-report2.ejs");

  try {
    // Fetch report data from MongoDB based on criteria
    const reportData = await getDetailedConsolidatedReportData(criteria);

    console.log("reportData");
    console.log(reportData);

    if (reportData.message) {
      return res.json({ message: reportData.message });
    }
    
    // Render the EJS template with dynamic report data
    const reportHtml = await ejs.renderFile(templatePath, {
      // reportHeader: reportData.reportHeader,
      headerInfo: reportData.headerInfo,
      headerLabels: reportData.headerLabels,
      data: reportData.data,
      roles: reportData.roles,
      printTimestamp: new Date().toLocaleString(),
      reportUrl: req.headers.referer || "",
    });


    // Then, render the main layout with the reportHtml injected as the body
    const layoutPath = path.join(__dirname, "views", "layouts", "main.ejs");
    const fullHtml = await ejs.renderFile(layoutPath, {
      // reportHeader: reportData.reportHeader,
      headerInfo: reportData.headerInfo,
      headerLabels: reportData.headerLabels,
      body: reportHtml,
      roles: reportData.roles,
    });

    // console.log(reportData); // Log the path to ensure it's correct

    // Call the reusable function
    const pdfBuffer = await generatePDF(fullHtml, req, { landscape: true });

    // Send the generated PDF as response
    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="report.pdf"',
      "Content-Length": pdfBuffer.length,
    });
    res.send(pdfBuffer);
  } catch (error) {
    console.error("Error generating PDF:", error);
    res.status(500).send("Error generating PDF");
  }
});



module.exports = router;
