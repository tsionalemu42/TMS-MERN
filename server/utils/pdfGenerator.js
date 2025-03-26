const { chromium } = require("playwright");

// Launch Playwright to generate the PDF
async function generatePDF(htmlContent, req, options = {}) {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  await page.setContent(htmlContent, { waitUntil: "networkidle" });

  const pdfBuffer = await page.pdf({
    format: options.format || "A4",
    landscape: options.landscape ?? false, // Set orientation based on caller
    printBackground: options.printBackground ?? true,
    displayHeaderFooter: options.displayHeaderFooter ?? true,
    footerTemplate: options.footerTemplate || `
        <div style="font-size:10px; width:100%; display:flex; justify-content:space-between; padding: 10px 20px;">
            <span style="text-align:left;">Printed on: ${new Date().toLocaleString()} • Source: ${req.headers.referer || ""}</span>
            <span style="text-align:right; margin-right:20px;">Page <span class="pageNumber">{{pageNumber}}</span> of <span class="totalPages">{{totalPages}}</span></span>
        </div>`,
    margin: options.margin || { top: "5mm", right: "10mm", bottom: "25mm", left: "10mm" }
  });

  await browser.close();
  return pdfBuffer;
}

module.exports = generatePDF;
