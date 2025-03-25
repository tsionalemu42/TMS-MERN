//const Certificate = require("../models/Certificate"); // Assuming you have a Certificate model

const { PDFDocument, rgb, StandardFonts } = require("pdf-lib");
const fsSync = require("fs"); // using synchronous fs for binary image reading
const path = require("path");
const Enrollment = require("../models/Enrollment");
const Trainee = require("../models/Trainee");
const fontkit = require("@pdf-lib/fontkit"); // Require fontkit

exports.getCertificatesBySchedule = async (req, res) => {
  try {
    const { scheduleId } = req.params;

    // Fetch enrollments related to the schedule with relevant data
    const enrollments = await Enrollment.find({
      schedule_id: scheduleId,
      "requests.status": "Completed",
    })
      .populate({
        path: "requests.request_id",
        select: "reference_number org_id details",
        populate: [
          {
            path: "org_id",
            select: "org_name_en",
          },
          {
            path: "details.trainee_id",
            select: "first_name middle_name last_name phone email job_detail",
          },
        ],
      })
      .populate({
        path: "schedule_id",
        populate: [
          { path: "role_id", select: "role_name.en" },
          { path: "trainer_id", select: "first_name middle_name last_name" },
        ],
      });

    if (!enrollments.length) {
      return res.status(404).json({ message: "No completed trainees found." });
    }

    // Map the enrollment data to return the necessary certificate information
    const certificates = enrollments.map((enrollment) => {
      const schedule = enrollment.schedule_id || {};
      const requestInfo = enrollment.requests?.[0]?.request_id || {};
      const trainee = requestInfo?.details?.[0]?.trainee_id || {};

      return {
        traineeId: trainee._id,
        fullName: `${trainee.first_name} ${trainee.last_name}`,
        phone: trainee.phone,
        certificate_status:
          requestInfo.trainees?.[0]?.certificate_status || "Not Issued",
        issued_date: requestInfo.trainees?.[0]?.issued_date || null,
        scheduleName: schedule.schedule_name || "N/A",
        trainingType: schedule.training_type || "N/A",
        roleName: schedule.role_id?.role_name.en || "N/A",
        trainer: schedule.trainer_id
          ? schedule.trainer_id
              .map((trainer) => `${trainer.first_name} ${trainer.last_name}`)
              .join(", ")
          : "N/A",
      };
    });

    res.json({ completedTrainees: certificates });
  } catch (error) {
    console.error("Error fetching certificates:", error);
    res.status(500).json({ message: "Server error fetching certificates." });
  }
};

// View certificate details
exports.getCertificateByTrainee = async (req, res) => {
  try {
    const { traineeId } = req.params;
    console.log("Fetching certificate for trainee:", traineeId);

    // Fetch the trainee
    const trainee = await Trainee.findById(traineeId);
    if (!trainee) {
      console.warn("Trainee not found for id:", traineeId);
      return res.status(404).json({
        success: false,
        message: "Trainee not found",
      });
    }

    // Fetch an enrollment that contains a trainee record for the given traineeId
    const enrollment = await Enrollment.findOne({
      "requests.trainees.trainee_id": traineeId,
    })
      .populate({
        path: "schedule_id",
        select: "schedule_name training_type start_date_ec end_date_ec",
      })
      .populate({
        path: "requests.request_id",
        select: "reference_number org_id details",
        populate: [
          {
            path: "org_id",
            select: "org_name_en",
          },
        ],
      });

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: "Enrollment not found for trainee",
      });
    }

    // Find the specific trainee record within the enrollment requests
    let traineeRecord;
    for (const reqObj of enrollment.requests) {
      traineeRecord = reqObj.trainees.find(
        (t) => t.trainee_id.toString() === traineeId
      );
      if (traineeRecord) break;
    }

    if (!traineeRecord) {
      return res.status(404).json({
        success: false,
        message: "Trainee enrollment record not found",
      });
    }

    // Build the certificate data from trainee and enrollment information.
    // Adjust these fields as needed.
    const certificateData = {
      trainee_name: `${trainee.first_name.en} ${trainee.last_name.en}`, // using English names, adjust if needed
      certificate_status: traineeRecord.certificate_status,
      approved_date: traineeRecord.approved_date,
      scheduleName: enrollment.schedule_id?.schedule_name || "N/A",
      trainingType: enrollment.schedule_id?.training_type || "N/A",
      start_date: enrollment.schedule_id?.start_date_ec || "Not Available",
      end_date: enrollment.schedule_id?.end_date_ec || "Not Available",
    };

    res.status(200).json({
      success: true,
      message: "Certificate fetched successfully",
      certificateData,
    });
  } catch (error) {
    console.error("Error fetching certificate:", error);
    res.status(500).json({
      success: false,
      message: "An error occurred while fetching certificate data",
    });
  }
};

// exports.generateCertificatePDF = async (req, res) => {
//   try {
//     const { traineeId } = req.params;

//     // Define the path to your custom font
//     const fontPath = path.join(
//       __dirname,
//       "../../client/public/fonts/NotoSansEthiopic-VariableFont_wdth,wght.ttf"
//     );
//     // Read the font file
//     const fontBytes = fsSync.readFileSync(fontPath);
//     // Embed the custom font into the PDF document
//     const customFont = await pdfDoc.embedFont(fontBytes);

//     // Fetch trainee details
//     const trainee = await Trainee.findById(traineeId);
//     if (!trainee) {
//       return res.status(404).json({ error: "Trainee not found" });
//     }

//     // Fetch the enrollment record for this trainee
//     const enrollment = await Enrollment.findOne({
//       "requests.trainees.trainee_id": traineeId,
//     })
//       .populate({
//         path: "schedule_id",
//         select:
//           "schedule_name start_date_ec end_date_ec start_date_gc end_date_gc training_type",
//         populate: {
//           path: "role_id",
//           select: "module_ids", // instead of role_name.en
//           populate: {
//             path: "module_ids",
//             select: "module_name",
//           },
//         },
//       })
//       .populate({
//         path: "requests.request_id",
//         select: "details",
//       });

//     if (!enrollment) {
//       return res
//         .status(404)
//         .json({ error: "Enrollment not found for trainee" });
//     }

//     // Prepare template data
//     const certificateData = {
//       trainee_name_en: `${trainee.first_name.en || ""} ${
//         trainee.middle_name.en || ""
//       } ${trainee.last_name.en || ""}`.trim(),
//       trainee_name_am: `${trainee.first_name.am || ""} ${
//         trainee.middle_name.am || ""
//       } ${trainee.last_name.am || ""}`.trim(),

//       training_days: 5, // Modify this if needed
//       start_date_ec: enrollment.schedule_id.start_date_ec,
//       end_date_ec: enrollment.schedule_id.end_date_ec,
//       start_date_gc: enrollment.schedule_id.start_date_gc,
//       end_date_gc: enrollment.schedule_id.end_date_gc,
//       // role: enrollment.schedule_id.role_id
//       //   ? enrollment.schedule_id.role_id.role_name.en
//       //   : "N/A",

//       modules:
//         enrollment.schedule_id.role_id &&
//         enrollment.schedule_id.role_id.module_ids &&
//         enrollment.schedule_id.role_id.module_ids.length > 0
//           ? enrollment.schedule_id.role_id.module_ids
//               .map((mod) => mod.module_name)
//               .join(", ")
//           : "N/A",
//       issue_date: new Date().toLocaleDateString(),
//     };

//     // Create a new PDF Document
//     const pdfDoc = await PDFDocument.create();

//     // Set page dimensions
//     const pageWidth = 1123; // A4 width in pixels
//     const pageHeight = 794; // A4 height in pixels
//     const page = pdfDoc.addPage([pageWidth, pageHeight]);

//     // Load certificate background image
//     const imagePath = path.join(
//       __dirname,
//       "../../client/public/img/certificate_bg.jpg"
//     );
//     const imageBytes = fsSync.readFileSync(imagePath);
//     const bgImage = await pdfDoc.embedJpg(imageBytes);

//     // Draw the background image
//     page.drawImage(bgImage, {
//       x: 0,
//       y: 0,
//       width: pageWidth,
//       height: pageHeight,
//     });

//     // Embed a standard font
//     const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

//     // Draw the trainee's name
//     // Convert inches to points
//     // const inchToPoint = 72;
//     const inchToPoint = (inch) => inch * 72;

//     // Draw the start date Amharic
//     page.drawText(certificateData.start_date_ec, {
//       x: inchToPoint(4.3),
//       y: pageHeight - inchToPoint(5.9),
//       size: 20,
//       font,
//       color: rgb(0, 0, 0),
//     });

//     // Draw the end date Amharic
//     page.drawText(certificateData.end_date_ec, {
//       x: inchToPoint(0.9),
//       y: pageHeight - inchToPoint(6.4),
//       size: 20,
//       font,
//       color: rgb(0, 0, 0),
//     });

//     page.drawText(certificateData.modules, {
//       x: inchToPoint(0.9),
//       y: pageHeight - inchToPoint(6.9),
//       size: 20,
//       font,
//       color: rgb(0, 0, 0),
//     });
//     // Draw the training day
//     const training_days = ` ${certificateData.training_days} `;
//     page.drawText(training_days, {
//       x: inchToPoint(3.2),
//       y: pageHeight - inchToPoint(6.4),
//       size: 20,
//       font,
//       color: rgb(0, 0, 0),
//     });
//     // Draw the training day in english
//     page.drawText(training_days, {
//       x: inchToPoint(9.2),
//       y: pageHeight - inchToPoint(7.0),
//       size: 20,
//       font,
//       color: rgb(0, 0, 0),
//     });

//     page.drawText(certificateData.modules, {
//       x: inchToPoint(11.5),
//       y: pageHeight - inchToPoint(7.0),
//       size: 20,
//       font,
//       color: rgb(0, 0, 0),
//     });
//     // Draw the trainee's name in Amharic
//     page.drawText(certificateData.trainee_name_am, {
//       x: inchToPoint(1.5),
//       y: pageHeight - inchToPoint(7.9),
//       size: 20,
//       font: customFont,
//       color: rgb(0, 0, 0),
//     });

//     // Draw issue date  E.c
//     page.drawText(certificateData.end_date_ec, {
//       x: inchToPoint(2.5),
//       y: pageHeight - inchToPoint(8.9),
//       size: 20,
//       font,
//       color: rgb(0, 0, 0),
//     });

//     page.drawText(certificateData.trainee_name_en, {
//       x: inchToPoint(8.8),
//       y: pageHeight - inchToPoint(6.3),
//       size: 20,
//       font,
//       color: rgb(0, 0, 0),
//     });

//     page.drawText(certificateData.start_date_gc.toLocaleDateString(), {
//       x: inchToPoint(10.2),
//       y: pageHeight - inchToPoint(7.8),
//       size: 20,
//       font,
//       color: rgb(0, 0, 0),
//     });

//     // Draw the end date Amharic
//     page.drawText(certificateData.end_date_gc.toLocaleDateString(), {
//       x: inchToPoint(12.0),
//       y: pageHeight - inchToPoint(7.8),
//       size: 20,
//       font,
//       color: rgb(0, 0, 0),
//     });

//     page.drawText(certificateData.end_date_gc.toLocaleDateString(), {
//       x: inchToPoint(10.2),
//       y: pageHeight - inchToPoint(8.8),
//       size: 20,
//       font,
//       color: rgb(0, 0, 0),
//     });

//     // Save the PDF document
//     const pdfBytes = await pdfDoc.save();

//     // Send PDF response
//     res.set({
//       "Content-Type": "application/pdf",
//       "Content-Disposition": `inline; filename="certificate.pdf"`,
//     });
//     res.send(Buffer.from(pdfBytes));
//   } catch (error) {
//     console.error("Error generating PDF:", error);
//     res.status(500).json({ error: "Error generating PDF" });
//   }
// };

// exports.generateCertificatePDF = async (req, res) => {
//   try {
//     const { traineeId } = req.params;

//     // Create a new PDF Document first!
//     const pdfDoc = await PDFDocument.create();
//     // Register fontkit with the document
//     pdfDoc.registerFontkit(fontkit);

//     // Define the path to your custom font
//     const fontPath = path.join(
//       __dirname,
//       "../../client/public/fonts/NotoSansEthiopic-VariableFont_wdth,wght.ttf"
//     );
//     // Read the font file
//     const fontBytes = fsSync.readFileSync(fontPath);
//     // Embed the custom font into the PDF document
//     const customFont = await pdfDoc.embedFont(fontBytes);

//     // Fetch trainee details
//     const trainee = await Trainee.findById(traineeId);
//     if (!trainee) {
//       return res.status(404).json({ error: "Trainee not found" });
//     }

//     // Fetch the enrollment record for this trainee
//     const enrollment = await Enrollment.findOne({
//       "requests.trainees.trainee_id": traineeId,
//     })
//       .populate({
//         path: "schedule_id",
//         select:
//           "schedule_name start_date_ec end_date_ec start_date_gc end_date_gc training_type",
//         populate: {
//           path: "role_id",
//           select: "module_ids", // instead of role_name.en
//           populate: {
//             path: "module_ids",
//             select: "module_name",
//           },
//         },
//       })
//       .populate({
//         path: "requests.request_id",
//         select: "details",
//       });

//     if (!enrollment) {
//       return res
//         .status(404)
//         .json({ error: "Enrollment not found for trainee" });
//     }

//     // Prepare template data
//     const certificateData = {
//       trainee_name_en: `${trainee.first_name.en || ""} ${
//         trainee.middle_name.en || ""
//       } ${trainee.last_name.en || ""}`.trim(),
//       trainee_name_am: `${trainee.first_name.am || ""} ${
//         trainee.middle_name.am || ""
//       } ${trainee.last_name.am || ""}`.trim(),
//       training_days: 5,
//       start_date_ec: enrollment.schedule_id.start_date_ec,
//       end_date_ec: enrollment.schedule_id.end_date_ec,
//       start_date_gc: enrollment.schedule_id.start_date_gc,
//       end_date_gc: enrollment.schedule_id.end_date_gc,
//       modules:
//         enrollment.schedule_id.role_id &&
//         enrollment.schedule_id.role_id.module_ids &&
//         enrollment.schedule_id.role_id.module_ids.length > 0
//           ? enrollment.schedule_id.role_id.module_ids
//               .map((mod) => mod.module_name)
//               .join(", ")
//           : "N/A",
//       issue_date: new Date().toLocaleDateString(),
//     };

//     // Set page dimensions and add a page
//     const pageWidth = 1123;
//     const pageHeight = 794;
//     const page = pdfDoc.addPage([pageWidth, pageHeight]);

//     // Load certificate background image
//     const imagePath = path.join(
//       __dirname,
//       "../../client/public/img/certificate_bg.jpg"
//     );
//     const imageBytes = fsSync.readFileSync(imagePath);
//     const bgImage = await pdfDoc.embedJpg(imageBytes);

//     page.drawImage(bgImage, {
//       x: 0,
//       y: 0,
//       width: pageWidth,
//       height: pageHeight,
//     });

//     // Embed a standard font (for non-Amharic text)
//     const standardFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

//     // Helper function: Convert inches to points
//     const inchToPoint = (inch) => inch * 72;

//     // Draw text elements on the PDF
//     page.drawText(certificateData.start_date_ec, {
//       x: inchToPoint(4.3),
//       y: pageHeight - inchToPoint(5.9),
//       size: 20,
//       font: standardFont,
//       color: rgb(0, 0, 0),
//     });
//     // ... (other drawText calls) ...

//     // Use the custom font for Amharic text
//     page.drawText(certificateData.trainee_name_am, {
//       x: inchToPoint(1.5),
//       y: pageHeight - inchToPoint(7.9),
//       size: 20,
//       font: customFont,
//       color: rgb(0, 0, 0),
//     });

//     // Save the PDF document and send it in the response
//     const pdfBytes = await pdfDoc.save();
//     res.set({
//       "Content-Type": "application/pdf",
//       "Content-Disposition": `inline; filename="certificate.pdf"`,
//     });
//     res.send(Buffer.from(pdfBytes));
//   } catch (error) {
//     console.error("Error generating PDF:", error);
//     res.status(500).json({ error: "Error generating PDF" });
//   }
// };
exports.generateCertificatePDF = async (req, res) => {
  try {
    const { traineeId } = req.params;

    // First, fetch trainee and enrollment details from the database
    const trainee = await Trainee.findById(traineeId);
    if (!trainee) {
      return res.status(404).json({ error: "Trainee not found" });
    }

    const enrollment = await Enrollment.findOne({
      "requests.trainees.trainee_id": traineeId,
    })
      .populate({
        path: "schedule_id",
        select:
          "schedule_name start_date_ec end_date_ec start_date_gc end_date_gc training_type",
        populate: {
          path: "role_id",
          select: "module_ids", // instead of role_name.en
          populate: {
            path: "module_ids",
            select: "module_name",
          },
        },
      })
      .populate({
        path: "requests.request_id",
        select: "details",
      });

    if (!enrollment) {
      return res
        .status(404)
        .json({ error: "Enrollment not found for trainee" });
    }

    // Prepare your certificate data object
    const certificateData = {
      trainee_name_en: `${trainee.first_name.en || ""} ${
        trainee.middle_name.en || ""
      } ${trainee.last_name.en || ""}`.trim(),
      trainee_name_am: `${trainee.first_name.am || ""} ${
        trainee.middle_name.am || ""
      } ${trainee.last_name.am || ""}`.trim(),
      training_days: 5, // Modify if needed
      start_date_ec: enrollment.schedule_id.start_date_ec,
      end_date_ec: enrollment.schedule_id.end_date_ec,
      start_date_gc: enrollment.schedule_id.start_date_gc,
      end_date_gc: enrollment.schedule_id.end_date_gc,
      modules_am:
        enrollment.schedule_id.role_id &&
        enrollment.schedule_id.role_id.module_ids &&
        enrollment.schedule_id.role_id.module_ids.length > 0
          ? enrollment.schedule_id.role_id.module_ids
              .map((mod) => mod.module_name.am)
              .join(", ")
          : "N/A",
      modules_en:
        enrollment.schedule_id.role_id &&
        enrollment.schedule_id.role_id.module_ids &&
        enrollment.schedule_id.role_id.module_ids.length > 0
          ? enrollment.schedule_id.role_id.module_ids
              .map((mod) => mod.module_name.en)
              .join(", ")
          : "N/A",
      issue_date: new Date().toLocaleDateString(),
    };

    // Create a new PDF Document
    const pdfDoc = await PDFDocument.create();

    // Register fontkit so custom fonts can be embedded
    pdfDoc.registerFontkit(fontkit);

    // Define the path to your custom font and embed it
    const fontPath = path.join(
      __dirname,
      "../../client/public/fonts/NotoSansEthiopic-VariableFont_wdth,wght.ttf"
    );
    const fontBytes = fsSync.readFileSync(fontPath);
    const customFont = await pdfDoc.embedFont(fontBytes);

    // Embed a standard font for text that doesn't require Unicode support
    const standardFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    // Set page dimensions and add a page
    const pageWidth = 1123; // A4 width in pixels
    const pageHeight = 794; // A4 height in pixels
    const page = pdfDoc.addPage([pageWidth, pageHeight]);

    // Load certificate background image
    const imagePath = path.join(
      __dirname,
      "../../client/public/img/certificate_bg.jpg"
    );
    const imageBytes = fsSync.readFileSync(imagePath);
    const bgImage = await pdfDoc.embedJpg(imageBytes);

    // Draw the background image
    page.drawImage(bgImage, {
      x: 0,
      y: 0,
      width: pageWidth,
      height: pageHeight,
    });

    // Helper: Convert inches to points (1 inch = 72 points)
    const inchToPoint = (inch) => inch * 72;

    // Draw various text elements on the PDF using the appropriate fonts
    page.drawText(certificateData.start_date_ec, {
      x: inchToPoint(4.3),
      y: pageHeight - inchToPoint(5.9),
      size: 20,
      font: standardFont,
      color: rgb(0, 0, 0),
    });

    page.drawText(certificateData.end_date_ec, {
      x: inchToPoint(0.9),
      y: pageHeight - inchToPoint(6.4),
      size: 20,
      font: standardFont,
      color: rgb(0, 0, 0),
    });

    page.drawText(certificateData.modules_am, {
      x: inchToPoint(0.9),
      y: pageHeight - inchToPoint(6.9),
      size: 20,
      font: standardFont,
      color: rgb(0, 0, 0),
    });

    const training_days = ` ${certificateData.training_days} `;
    page.drawText(training_days, {
      x: inchToPoint(3.2),
      y: pageHeight - inchToPoint(6.4),
      size: 20,
      font: standardFont,
      color: rgb(0, 0, 0),
    });

    page.drawText(training_days, {
      x: inchToPoint(9.2),
      y: pageHeight - inchToPoint(7.0),
      size: 20,
      font: standardFont,
      color: rgb(0, 0, 0),
    });

    page.drawText(certificateData.modules_en, {
      x: inchToPoint(11.5),
      y: pageHeight - inchToPoint(7.0),
      size: 20,
      font: standardFont,
      color: rgb(0, 0, 0),
    });

    // Use the custom font for Amharic text
    page.drawText(certificateData.trainee_name_am, {
      x: inchToPoint(1.5),
      y: pageHeight - inchToPoint(7.9),
      size: 20,
      font: customFont,
      color: rgb(0, 0, 0),
    });

    page.drawText(certificateData.end_date_ec, {
      x: inchToPoint(2.5),
      y: pageHeight - inchToPoint(8.9),
      size: 20,
      font: standardFont,
      color: rgb(0, 0, 0),
    });

    page.drawText(certificateData.trainee_name_en, {
      x: inchToPoint(8.8),
      y: pageHeight - inchToPoint(6.3),
      size: 20,
      font: standardFont,
      color: rgb(0, 0, 0),
    });

    page.drawText(certificateData.start_date_gc.toLocaleDateString(), {
      x: inchToPoint(10.2),
      y: pageHeight - inchToPoint(7.8),
      size: 20,
      font: standardFont,
      color: rgb(0, 0, 0),
    });

    page.drawText(certificateData.end_date_gc.toLocaleDateString(), {
      x: inchToPoint(12.0),
      y: pageHeight - inchToPoint(7.8),
      size: 20,
      font: standardFont,
      color: rgb(0, 0, 0),
    });

    page.drawText(certificateData.end_date_gc.toLocaleDateString(), {
      x: inchToPoint(10.2),
      y: pageHeight - inchToPoint(8.8),
      size: 20,
      font: standardFont,
      color: rgb(0, 0, 0),
    });

    // Save the PDF document
    const pdfBytes = await pdfDoc.save();

    // Send the PDF in the response
    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="certificate.pdf"`,
    });
    res.send(Buffer.from(pdfBytes));
  } catch (error) {
    console.error("Error generating PDF:", error);
    res.status(500).json({ error: "Error generating PDF" });
  }
};
exports.generateCertificate = async (req, res) => {
  try {
    const { traineeId } = req.params;
    // Fetch trainee details
    const trainee = await Trainee.findById(traineeId);
    if (!trainee) {
      return res.status(404).json({ error: "Trainee not found" });
    }

    // Fetch the enrollment record for this trainee.
    // We populate the schedule and further populate the role from the schedule.
    const enrollment = await Enrollment.findOne({
      "requests.trainees.trainee_id": traineeId,
    })
      .populate({
        path: "schedule_id",
        select:
          "schedule_name start_date_ec end_date_ec start_date_gc end_date_gc training_type",
        populate: {
          path: "role_id",
          select: "role_name.en",
        },
      })
      .populate({
        path: "requests.request_id",
        select: "details", // you can add more fields if needed
      });

    if (!enrollment) {
      return res
        .status(404)
        .json({ error: "Enrollment not found for trainee" });
    }
    //const fullName =
    // `${traineeDetails.first_name.en} ${traineeDetails.middle_name.en} ${traineeDetails.last_name.en}`.trim();

    // Build the certificate data with both English and Amharic names, calendar dates, and role
    const certificateData = {
      trainee_name_en: `${trainee.first_name.en || ""} ${
        trainee.middle_name.en || ""
      } ${trainee.last_name.en || ""}`.trim(),
      trainee_name_am: `${trainee.first_name.am || ""} ${
        trainee.middle_name.am || ""
      } ${trainee.last_name.am || ""}`.trim(),

      // You can compute training_days from date differences if needed; for now, it's set as 5
      training_days: 5,
      start_date_ec: enrollment.schedule_id.start_date_ec,
      end_date_ec: enrollment.schedule_id.end_date_ec,
      start_date_gc: enrollment.schedule_id.start_date_gc,
      end_date_gc: enrollment.schedule_id.end_date_gc,
      role: enrollment.schedule_id.role_id
        ? enrollment.schedule_id.role_id.role_name.en
        : "N/A",
      issue_date: new Date().toLocaleDateString(),
    };

    res.json({ certificateData });
  } catch (error) {
    console.error("Error generating certificate data:", error);
    res
      .status(500)
      .json({ error: "An error occurred while generating certificate data" });
  }
};
// exports.generateCertificate = async (req, res) => {
//   // Implement the logic to generate the certificate data (without the PDF generation)
//   const { traineeId } = req.params;
//   const trainee = await Trainee.findById(traineeId);
//   if (!trainee) {
//     return res.status(404).json({ error: "Trainee not found" });
//   }

//   // Additional logic for generating certificate details (not PDF)
//   const certificateData = {
//     trainee_name: `${trainee.first_name} ${trainee.middle_name || ""} ${
//       trainee.last_name
//     }`,
//     training_days: 5,
//     start_date: "2024-02-01",
//     end_date: "2024-02-05",
//     issue_date: new Date().toLocaleDateString(),
//   };

//   res.json({ certificateData });
// };
