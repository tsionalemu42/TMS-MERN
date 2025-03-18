const express = require("express");
const path = require("path");
const ejs = require("ejs");
const { chromium } = require("playwright");

const { getAllOrganizations, getAllRoles, getUniqueYears, getUpcomingSchedules, getTrainingsReportData } = require("./reportController");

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

// Optionally, you can remove or update the static template endpoint if it's not needed.
// router.get("/report-template", (req, res) => {
//   res.sendFile(path.join(__dirname, "templates", "report-template.ejs"));
// });

// PDF Generation Endpoint using EJS
router.post("/trainings-report/pdf", async (req, res) => {
    // Expect criteria in the request body (e.g., selectedOrgs, selectedRoles, etc.)
    const criteria = req.body;
    // if (!criteria || !criteria.selectedOrgs || !criteria.selectedRoles) {
    //   return { header: { reportName: "Trainings Report" }, data: [], message: "No organization or role has been selected." };
    // }    
     
    const templatePathOld = path.join(__dirname, "templates", "report-template.ejs");
    const templatePath = path.join(__dirname, "views", "templates", "training-report.ejs");
    // const headerImagePath = path.join(__dirname, 'logo-mof.png'); // Absolute path

    // Convert to file:// URL
    // const fileUrl = `file://${headerImagePath}`;

    try {
      // Fetch report data from MongoDB based on criteria
      const reportData = await getTrainingsReportData(criteria);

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
        // headerImageUrl: fileUrl // adjust path as needed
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

      // Launch Playwright to generate the PDF
      const browser = await chromium.launch();
      const page = await browser.newPage();
      await page.setContent(fullHtml, { waitUntil: "networkidle" });
      const pdfBuffer = await page.pdf({
        format: "A4",
        printBackground: true,
        displayHeaderFooter: true,
        // headerTemplate: `<div></div>`, // Empty header template (or customize as needed)
        footerTemplate: `
            <div style="font-size:10px; width:100%; display:flex; justify-content:space-between; padding: 10px 20px; ">
                <span style="text-align:left;">Printed on: ${new Date().toLocaleString()} • Source: ${req.headers.referer || ""}</span>
                <span style="text-align:right; margin-right:20px;">Page <span class="pageNumber">{{pageNumber}}</span> of <span class="totalPages">{{totalPages}}</span></span>
            </div>`,
        margin: { top: "5mm", right: "10mm", bottom: "25mm", left: "10mm" }
      });
      await browser.close();
  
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
