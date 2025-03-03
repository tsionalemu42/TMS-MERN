// generateReport.js (Playwright for PDF Generation)
const { chromium } = require('playwright');
const fs = require('fs');

async function generatePDF(reportData) {
    const browser = await chromium.launch();
    const page = await browser.newPage();

    await page.setContent(`
        <html>
            <head>
                <title>Training Report</title>
            </head>
            <body>
                <h1>Training Report</h1>
                <p>Fiscal Year: ${reportData.criteria.fiscalYear}</p>
                <p>Training Status: ${reportData.criteria.trainingStatus}</p>
                <table border='1'>
                    <tr><th>Org</th><th>Role</th><th>Status</th></tr>
                    ${reportData.results.map(row => `
                        <tr>
                            <td>${row.organization}</td>
                            <td>${row.role}</td>
                            <td>${row.status}</td>
                        </tr>
                    `).join('')}
                </table>
            </body>
        </html>
    `);

    await page.pdf({ path: 'report.pdf', format: 'A4' });
    await browser.close();
}

module.exports = generatePDF;