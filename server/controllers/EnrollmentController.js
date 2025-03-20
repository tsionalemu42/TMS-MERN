//const Enrollment = require("../models/Enrollment");
//const Schedule = require("../models/Schedule"); // To verify if schedule exists
//const Request = require("../models/Request"); // To verify if requests exist
const Trainee = require("../models/Trainee"); // To verify if trainees exist
const mongoose = require("mongoose");
const Schedule = require("../models/Schedule");
const Request = require("../models/Request");
const Role = require("../models/Role");
const Enrollment = require("../models/Enrollment");
const TrainingCenter = require("../models/TrainingCenter");

const { toEthiopian, toGregorian } = require("ethiopian-date");
const Log = require("../models/Log"); // Assuming you have the Log model imported

const createOrUpdateEnrollment = async (req, res) => {
  const { schedule_id, requests } = req.body;

  try {
    // Fetch schedule details so we can use its training_type and role_id in our update
    const schedule = await Schedule.findById(schedule_id);
    if (!schedule) {
      return res.status(404).json({ message: "Schedule not found" });
    }
    const { training_type, role_id } = schedule;

    // Check if an enrollment exists for the given schedule
    let enrollment = await Enrollment.findOne({ schedule_id });

    if (enrollment) {
      // Process each request in the payload
      for (const reqPayload of requests) {
        const { request_id, trainees } = reqPayload;

        // Find if the request already exists in the enrollment
        const existingRequest = enrollment.requests.find(
          (req) => req.request_id.toString() === request_id
        );

        if (existingRequest) {
          // Avoid duplicates for existing trainees:
          // Create a set of existing trainee IDs (as strings)
          const existingTraineeIds = new Set(
            existingRequest.trainees.map((t) => t.trainee_id.toString())
          );
          // Only add trainees not already in this request
          const newTrainees = trainees.filter(
            (trainee) => !existingTraineeIds.has(trainee.trainee_id)
          );

          if (newTrainees.length > 0) {
            existingRequest.trainees.push(
              ...newTrainees.map((trainee) => ({
                trainee_id: trainee.trainee_id,
                status: trainee.status || "Enrolled",
                certificate_status: trainee.certificate_status || "Not Issued",
              }))
            );
          }
        } else {
          // Add a new request to the enrollment
          enrollment.requests.push({
            request_id,
            trainees: trainees.map((trainee) => ({
              trainee_id: trainee.trainee_id,
              status: trainee.status || "Enrolled",
              certificate_status: trainee.certificate_status || "Not Issued",
            })),
          });
        }

        // Update enroll_status for trainees in the Request model,
        // but only update details where training_type and role_id match the schedule's.
        for (const trainee of trainees) {
          await Request.updateOne(
            {
              _id: request_id,
              // Ensure that we only update a detail matching the schedule's criteria
              details: {
                $elemMatch: {
                  trainee_id: trainee.trainee_id,
                  training_type: training_type,
                  role_id: role_id,
                },
              },
            },
            { $set: { "details.$.enroll_status": "Enrolled" } }
          );
        }
      }

      await enrollment.save();

      return res.status(200).json({
        message: "Enrollment updated successfully",
        enrollment,
      });
    } else {
      // Create a new enrollment if none exists
      enrollment = new Enrollment({
        schedule_id,
        requests: requests.map((reqPayload) => ({
          request_id: reqPayload.request_id,
          trainees: reqPayload.trainees.map((trainee) => ({
            trainee_id: trainee.trainee_id,
            status: trainee.status || "Enrolled",
            certificate_status: trainee.certificate_status || "Not Issued",
          })),
        })),
      });

      await enrollment.save();

      // Update enroll_status for all provided trainees in the Request model using the same filter condition
      for (const reqPayload of requests) {
        for (const trainee of reqPayload.trainees) {
          await Request.updateOne(
            {
              _id: reqPayload.request_id,
              details: {
                $elemMatch: {
                  trainee_id: trainee.trainee_id,
                  training_type: training_type,
                  role_id: role_id,
                },
              },
            },
            { $set: { "details.$.enroll_status": "Enrolled" } }
          );
        }
      }

      return res.status(201).json({
        message: "Enrollment created successfully",
        enrollment,
      });
    }
  } catch (error) {
    console.error("Error in createOrUpdateEnrollment:", error);
    res
      .status(500)
      .json({ message: "An error occurred", error: error.message });
  }
};

const getEnrollmentsBySchedule = async (req, res) => {
  try {
    const { schedule_id } = req.params;

    // Find enrollments for the given schedule
    const enrollments = await Enrollment.find({ schedule_id })
      .populate("requests.trainees.trainee_id", "full_name phone") // Populate trainee details inside requests
      .populate("requests.request_id", "reference_number"); // Populate request details

    if (enrollments.length === 0) {
      return res
        .status(404)
        .json({ message: "No enrollments found for this schedule" });
    }

    // Restructure the data as needed
    const structuredEnrollments = enrollments.map((enrollment) => ({
      schedule_id: enrollment.schedule_id,
      trainees: enrollment.requests.flatMap((request) =>
        request.trainees.map((trainee) => ({
          trainee_id: trainee.trainee_id._id,
          full_name: trainee.trainee_id.full_name,
          phone: trainee.trainee_id.phone,
          request_reference_number: request.request_id.reference_number,
        }))
      ),
    }));

    res.status(200).json({ enrollments: structuredEnrollments });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// READ: Get a single enrollment by ID
const getEnrollmentById = async (req, res) => {
  try {
    const { enrollment_id } = req.params;

    // Find enrollment by ID
    const enrollment = await Enrollment.findById(enrollment_id)
      .populate("requests.trainees.trainee_id", "full_name phone") // Populate trainees nested in requests
      .populate("requests.request_id", "reference_number"); // Populate request details inside requests

    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found" });
    }

    res.status(200).json({ enrollment });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// UPDATE: Update an enrollment (status, add/remove trainees)
const updateEnrollment = async (req, res) => {
  try {
    const { enrollmentId } = req.params; // Get enrollmentId from URL
    const { request_id, trainees } = req.body; // Get updated request_id and trainees from the body

    // Find the existing enrollment by ID
    const enrollment = await Enrollment.findById(enrollmentId);
    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found" });
    }

    // Check if the schedule exists (for validation purposes)
    const schedule = await Schedule.findById(enrollment.schedule_id);
    if (!schedule) {
      return res.status(404).json({ message: "Schedule not found" });
    }

    // Check if the requests exist
    const requests = await Request.find({ _id: { $in: request_id } });
    if (requests.length === 0) {
      return res.status(404).json({ message: "Requests not found" });
    }

    // Check if all provided trainees are valid
    const validTrainees = await Trainee.find({ _id: { $in: trainees } });
    if (validTrainees.length !== trainees.length) {
      return res.status(404).json({ message: "Some trainees are invalid" });
    }

    // Update the enrollment by modifying the corresponding request and trainees
    for (const request of requests) {
      const traineeDetails = request.details.filter((detail) =>
        trainees.includes(detail.trainee_id.toString())
      );

      // If trainees exist for the request, update them
      if (traineeDetails.length > 0) {
        traineeDetails.forEach((detail) => {
          detail.status = "Enrolled";
          detail.certificate_status = "Not Issued";
        });

        // Update the enrollment with the modified request details
        enrollment.requests = enrollment.requests.map((req) =>
          req._id.toString() === request._id.toString()
            ? { ...req, details: traineeDetails }
            : req
        );
      }
    }

    // Save the updated enrollment
    await enrollment.save();

    // Update the enroll_status of related requests to "Enrolled"
    await Request.updateMany(
      { _id: { $in: request_id }, "details.trainee_id": { $in: trainees } },
      { $set: { "details.$.enroll_status": "Enrolled" } }
    );

    res.status(200).json({
      message: "Enrollment updated successfully and requests updated",
      enrollment,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// DELETE: Delete an enrollment
const deleteEnrollment = async (req, res) => {
  try {
    const { enrollment_id } = req.params;

    // Find and delete the enrollment
    const enrollment = await Enrollment.findById(enrollment_id);
    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found" });
    }

    // Update the enroll_status of trainees in the related requests to "Pending"
    const requestIds = enrollment.requests.map((request) => request.request_id);
    const traineeIds = enrollment.requests.flatMap((request) =>
      request.trainees.map((trainee) => trainee.trainee_id)
    );

    // Update the status of trainees in the requests
    await Request.updateMany(
      { _id: { $in: requestIds }, "details.trainee_id": { $in: traineeIds } },
      { $set: { "details.$.enroll_status": "Pending" } }
    );

    // Optionally, delete requests if there are no more trainees under them
    for (const requestId of requestIds) {
      const request = await Request.findById(requestId);
      if (request && request.details.length === 0) {
        await Request.findByIdAndDelete(requestId);
      }
    }

    // Now delete the enrollment
    await enrollment.remove();

    res.status(200).json({ message: "Enrollment deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// const getEligibleTraineesForEnrollment = async (req, res) => {
//   try {
//     const { schedule_id } = req.params;

//     // Validate schedule ID format
//     if (!mongoose.Types.ObjectId.isValid(schedule_id)) {
//       return res.status(400).json({ message: "Invalid schedule ID format" });
//     }

//     // Fetch schedule details
//     const schedule = await Schedule.findById(schedule_id);
//     if (!schedule) {
//       return res.status(404).json({ message: "Schedule not found" });
//     }

//     const { training_type, role_id } = schedule;

//     // Fetch matching requests with trainee and organization populated
//     const matchingRequests = await Request.find({
//       "details.training_type": training_type,
//       "details.role_id": role_id,
//       "details.enroll_status": "Pending",
//     })
//       .populate("details.trainee_id", "first_name middle_name last_name phone")
//       .populate("org_id", "org_name_en"); // Populate organization name

//     // Extract eligible trainees
//     const eligibleTrainees = matchingRequests.flatMap((request) =>
//       request.details
//         .filter(
//           (detail) =>
//             detail.training_type === training_type &&
//             detail.role_id.equals(role_id) &&
//             detail.enroll_status === "Pending"
//         )
//         .map((detail) => {
//           const { first_name, middle_name, last_name, phone } =
//             detail.trainee_id || {};

//           return {
//             trainee_id: detail.trainee_id?._id || null,
//             full_name: `${first_name?.en || ""} ${middle_name?.en || ""} ${
//               last_name?.en || ""
//             }`.trim(),
//             phone: phone || "N/A",
//             request_date: request.request_date || null,
//             organization: request.org_id?.org_name_en || "N/A",
//             request_id: request._id,
//           };
//         })
//     );

//     res.status(200).json(eligibleTrainees);
//   } catch (error) {
//     console.error("Error fetching eligible trainees:", error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// };

const getEligibleTraineesForEnrollment = async (req, res) => {
  try {
    const { schedule_id } = req.params;

    // Validate schedule ID format
    if (!mongoose.Types.ObjectId.isValid(schedule_id)) {
      return res.status(400).json({ message: "Invalid schedule ID format" });
    }

    // Fetch schedule details (assumes schedule stores date range and role)
    const schedule = await Schedule.findById(schedule_id);
    if (!schedule) {
      return res.status(404).json({ message: "Schedule not found" });
    }
    const { training_type, role_id, start_date_gc, end_date_gc } = schedule;
    const currentStart = new Date(start_date_gc);
    const currentEnd = new Date(end_date_gc);

    // Fetch matching requests with trainee and organization populated
    const matchingRequests = await Request.find({
      "details.training_type": training_type,
      "details.role_id": role_id,
      "details.enroll_status": "Pending",
    })
      .populate("details.trainee_id", "first_name middle_name last_name phone")
      .populate("org_id", "org_name_en");

    // Gather candidate trainee IDs from the matching requests
    let candidateTraineeIds = [];
    matchingRequests.forEach((request) => {
      request.details.forEach((detail) => {
        if (
          detail.training_type === training_type &&
          detail.role_id.equals(role_id) &&
          detail.enroll_status === "Pending" &&
          detail.trainee_id
        ) {
          candidateTraineeIds.push(detail.trainee_id._id);
        }
      });
    });
    candidateTraineeIds = [
      ...new Set(candidateTraineeIds.map((id) => id.toString())),
    ];

    // Find enrollments for these candidates that might overlap the current schedule dates
    const overlappingEnrollments = await Enrollment.find({
      "requests.trainees.trainee_id": { $in: candidateTraineeIds },
    }).populate("schedule_id", "start_date_gc end_date_gc role_id");

    // Determine conflicting trainee IDs:
    // Exclude a trainee if they are enrolled in an overlapping schedule with a different role.
    const conflictingTraineeIds = new Set();
    overlappingEnrollments.forEach((enrollment) => {
      const enrolledSchedule = enrollment.schedule_id;
      if (enrolledSchedule) {
        const enrolledStart = new Date(enrolledSchedule.start_date_gc);
        const enrolledEnd = new Date(enrolledSchedule.end_date_gc);
        // Check for date overlap
        const datesOverlap =
          enrolledStart <= currentEnd && enrolledEnd >= currentStart;
        // If dates overlap and the enrolled schedule's role is different, mark those trainee IDs as conflicting
        if (
          datesOverlap &&
          enrolledSchedule.role_id.toString() !== role_id.toString()
        ) {
          enrollment.requests.forEach((reqItem) => {
            reqItem.trainees.forEach((traineeRecord) => {
              conflictingTraineeIds.add(traineeRecord.trainee_id.toString());
            });
          });
        }
      }
    });

    // Build eligible trainees list by filtering out any conflicting trainee IDs
    const eligibleTrainees = matchingRequests.flatMap((request) =>
      request.details
        .filter(
          (detail) =>
            detail.training_type === training_type &&
            detail.role_id.equals(role_id) &&
            detail.enroll_status === "Pending" &&
            detail.trainee_id &&
            !conflictingTraineeIds.has(detail.trainee_id._id.toString())
        )
        .map((detail) => {
          const { first_name, middle_name, last_name, phone } =
            detail.trainee_id || {};
          return {
            trainee_id: detail.trainee_id ? detail.trainee_id._id : null,
            full_name: `${first_name?.en || ""} ${middle_name?.en || ""} ${
              last_name?.en || ""
            }`.trim(),
            phone: phone || "N/A",
            request_date: request.request_date_ec || null,
            organization: request.org_id?.org_name_en || "N/A",
            request_id: request._id,
          };
        })
    );

    res.status(200).json(eligibleTrainees);
  } catch (error) {
    console.error("Error fetching eligible trainees:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// const getEnrolledTrainees = async (req, res) => {
//   try {
//     const { scheduleId } = req.params;

//     // Ensure scheduleId is present and valid
//     if (!scheduleId) {
//       return res.status(400).json({ message: "scheduleId is required." });
//     }

//     if (!mongoose.Types.ObjectId.isValid(scheduleId)) {
//       return res.status(400).json({ message: "Invalid scheduleId format." });
//     }

//     // Fetch enrollment details for the scheduleId
//     const enrollment = await Enrollment.findOne({ schedule_id: scheduleId })
//       .populate("schedule_id", "name")
//       .populate({
//         path: "requests.request_id",
//         select: "org_id request_date details",
//         populate: {
//           path: "org_id",

//           select: "org_name_en", // Organization name

//         },
//       })
//       .populate({
//         path: "requests.trainees.trainee_id",
//         select: "first_name middle_name last_name phone",
//       });

//     // If no enrollment found, return an empty list
//     if (!enrollment || enrollment.requests.length === 0) {
//       return res.status(200).json([]); // Empty list with a 200 OK status
//     }

//     // Build the list of enrolled trainees based on the trainees array in each request
//     const enrolledTrainees = enrollment.requests.flatMap((request) => {
//       // Extract additional info from the populated Request document
//       const reqData = request.request_id || {};
//       const organization = reqData.org_id ? reqData.org_id.org_name_en : "N/A";
//       const request_date = reqData.request_date || null;

//       // Filter the trainees array for those with status "Enrolled"
//       return request.trainees
//         .filter((traineeRecord) => traineeRecord.status === "Enrolled")
//         .map((traineeRecord) => {
//           const trainee = traineeRecord.trainee_id;
//           const fullName = [
//             trainee.first_name?.en || "",
//             trainee.middle_name?.en || "",
//             trainee.last_name?.en || "",
//           ]
//             .filter((part) => part)
//             .join(" ");
//           return {
//             trainee_id: trainee._id,
//             full_name: fullName,
//             organization,
//             request_date,
//             status: traineeRecord.status,
//             certificate_status: traineeRecord.certificate_status,
//             phone: trainee.phone,
//           };

//     // Map the enrolled trainees
//     const enrolledTrainees = [];

//     // Iterate through the requests in the enrollment and map the trainees
//     enrollment.requests.forEach((request) => {
//       const requestId = request.request_id;

//       if (requestId) {
//         const { org_id, request_date, details } = requestId;

//         details.forEach((detail) => {

const getEnrolledTrainees = async (req, res) => {
  try {
    const { scheduleId } = req.params;

    // Ensure scheduleId is present and valid
    if (!scheduleId) {
      return res.status(400).json({ message: "scheduleId is required." });
    }

    if (!mongoose.Types.ObjectId.isValid(scheduleId)) {
      return res.status(400).json({ message: "Invalid scheduleId format." });
    }

    // Fetch enrollment details for the scheduleId
    const enrollment = await Enrollment.findOne({ schedule_id: scheduleId })
      .populate("schedule_id", "name")
      .populate({
        path: "requests.request_id",
        select: "org_id request_date_ec details",
        populate: {
          path: "org_id",
          select: "org_name_en", // Populate organization name
        },
      })
      .populate({
        path: "requests.trainees.trainee_id",
        select: "first_name middle_name last_name phone",
      });

    // If no enrollment found, return an empty list
    if (!enrollment || enrollment.requests.length === 0) {
      return res.status(200).json([]); // Empty list with a 200 OK status
    }

    // Map the enrolled trainees
    const enrolledTrainees = [];

    // Iterate through the requests in the enrollment and map the trainees
    enrollment.requests.forEach((request) => {
      const requestId = request.request_id;

      if (requestId) {
        const { org_id, request_date_ec, details } = requestId;

        details.forEach((detail) => {
          if (detail.enroll_status === "Enrolled") {
            const trainee = request.trainees.find(
              (t) => t.trainee_id && t.trainee_id._id.equals(detail.trainee_id)
            );

            if (trainee) {
              enrolledTrainees.push({
                trainee_id: trainee.trainee_id._id,
                full_name: [
                  trainee.trainee_id.first_name?.en || "",
                  trainee.trainee_id.middle_name?.en || "",
                  trainee.trainee_id.last_name?.en || "",
                ]
                  .filter((namePart) => namePart) // Filter out empty parts
                  .join(" "), // Join non-empty parts with a space
                organization: org_id?.org_name_en || "N/A",
                request_date: request_date_ec || null,
                status: trainee.status,
                certificate_status: trainee.certificate_status,
              });
            }
          }
        });
      }
    });

    res.status(200).json(enrolledTrainees);
  } catch (error) {
    console.error("Error fetching enrolled trainees:", error);
    res
      .status(500)
      .json({ message: "Internal server error. Please try again later." });
  }
};

const unenrollTrainees = async (req, res) => {
  try {
    const { scheduleId, traineeIds } = req.body;

    if (!scheduleId || !traineeIds?.length) {
      return res
        .status(400)
        .json({ message: "Schedule ID and trainee IDs are required." });
    }

    const enrollment = await Enrollment.findOne({ schedule_id: scheduleId });

    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found." });
    }

    // Track all requests and trainees to update in the Request model
    const requestUpdates = [];

    // Iterate through requests in the enrollment
    enrollment.requests = enrollment.requests.filter((request) => {
      const remainingTrainees = request.trainees.filter(
        (trainee) => !traineeIds.includes(trainee.trainee_id.toString())
      );

      // Collect details of trainees being removed
      const removedTrainees = request.trainees.filter((trainee) =>
        traineeIds.includes(trainee.trainee_id.toString())
      );

      // Add removed trainees to the update list
      if (removedTrainees.length > 0) {
        requestUpdates.push(
          ...removedTrainees.map((trainee) => ({
            requestId: request.request_id,
            traineeId: trainee.trainee_id,
          }))
        );
      }

      // Update request's trainees list or remove it if empty
      if (remainingTrainees.length > 0) {
        request.trainees = remainingTrainees;
        return true; // Keep the request in enrollment
      }
      return false; // Remove empty requests
    });

    // Save updated enrollment
    await enrollment.save();

    // Update the enroll_status in the Request model
    const updatePromises = requestUpdates.map(({ requestId, traineeId }) =>
      Request.updateOne(
        {
          _id: requestId,
          "details.trainee_id": traineeId,
        },
        { $set: { "details.$.enroll_status": "Pending" } }
      )
    );

    // Wait for all Request updates to complete
    await Promise.all(updatePromises);

    res.status(200).json({
      message: "Trainees unenrolled successfully.",
      modified: {
        enrollment: enrollment.requests.length,
        requests: requestUpdates.length,
      },
    });
  } catch (error) {
    console.error("Error unenrolling trainees:", error);
    res.status(500).json({ message: "Server error.", error: error.message });
  }
};

const countActiveTrainees = async (req, res) => {
  try {
    const count = await Enrollment.countDocuments({
      "requests.trainees": {
        $elemMatch: { status: "Enrolled" },
      },
    });
    res.status(200).json({ count });
  } catch (error) {
    console.error(
      "Error counting enrolled trainees from enrollment controller:",
      error
    );
    res.status(500).json({
      success: false,
      message:
        "An error occured while counting enrolled trainees from enrollment controller.",
      error: error.message,
    });
  }
};

const get5YearTraineeCount = async (req, res) => {
  try {
    const { fiscalStartYear } = getFiscalBoundaries();
    const minFiscalYear = fiscalStartYear - 4;
    const maxFiscalYear = fiscalStartYear;
    console.log("Ethiopian Fiscal Years:", minFiscalYear, "to", maxFiscalYear);

    // Aggregation pipeline:
    // 1. Join schedule details.
    // 2. Unwind arrays.
    // 3. Filter enrollments with Completed status.
    // 4. Extract Ethiopian date parts from scheduleDetails.start_date_ec (format "DD/MM/YYYY").
    // 5. Compute a derived fiscalYear for each record.
    // 6. Filter for records within the desired fiscal year range.
    // 7. Group by fiscalYear counting trainees and unique schedule_id (sessions).
    const result = await Enrollment.aggregate([
      {
        $lookup: {
          from: "schedules",
          localField: "schedule_id",
          foreignField: "_id",
          as: "scheduleDetails",
        },
      },
      { $unwind: "$scheduleDetails" },
      { $unwind: "$requests" },
      { $unwind: "$requests.trainees" },
      { $match: { "requests.trainees.status": "Completed" } },
      {
        $addFields: {
          ethiopian: {
            day: {
              $toInt: {
                $arrayElemAt: [
                  { $split: ["$scheduleDetails.start_date_ec", "/"] },
                  0,
                ],
              },
            },
            month: {
              $toInt: {
                $arrayElemAt: [
                  { $split: ["$scheduleDetails.start_date_ec", "/"] },
                  1,
                ],
              },
            },
            year: {
              $toInt: {
                $arrayElemAt: [
                  { $split: ["$scheduleDetails.start_date_ec", "/"] },
                  2,
                ],
              },
            },
          },
        },
      },
      // Compute fiscalYear: if ethiopian.month >= 11, fiscalYear = ethiopian.year; else fiscalYear = ethiopian.year - 1.
      {
        $addFields: {
          fiscalYear: {
            $cond: [
              { $gte: ["$ethiopian.month", 11] },
              { $add: ["$ethiopian.year", 1] },
              "$ethiopian.year",
            ],
          },
        },
      },
      // Filter records for fiscalYear between minFiscalYear and maxFiscalYear.
      {
        $match: {
          fiscalYear: { $gte: minFiscalYear, $lte: maxFiscalYear },
        },
      },
      {
        $group: {
          _id: "$fiscalYear",
          traineeCount: { $sum: 1 },
          sessionSet: { $addToSet: "$schedule_id" },
        },
      },
      {
        $project: {
          _id: 0,
          fiscalYear: "$_id",
          traineeCount: 1,
          sessionCount: { $size: "$sessionSet" },
        },
      },
      { $sort: { fiscalYear: 1 } },
    ]);

    // Build an array for each fiscal year from minFiscalYear to maxFiscalYear.
    const fiscalYears = [];
    for (let year = minFiscalYear; year <= maxFiscalYear; year++) {
      fiscalYears.push(year);
    }
    const formattedResult = fiscalYears.map((year) => {
      const found = result.find((item) => item.fiscalYear === year);
      return {
        fiscalYear: year,
        traineeCount: found ? found.traineeCount : 0,
        sessionCount: found ? found.sessionCount : 0,
      };
    });

    res.status(200).json({
      success: true,
      title: "Past 5 Fiscal Years Progress",
      data: formattedResult,
    });
    console.log("Past 5 Fiscal Years Progress:", formattedResult);
  } catch (err) {
    console.error(
      "Error fetching trainee counts from enrollment controller:",
      err
    );
    res.status(500).json({
      success: false,
      message:
        "An error occured while fetching past 5 years status from enrollment controller",
      error: err.message,
    });
    throw err;
  }
};

function getFiscalBoundaries() {
  const now = new Date();
  // Convert the current Gregorian date to Ethiopian
  // Assume toEthiopian returns an array: [year, month, day]
  const [ethYear, ethMonth, ethDay] = toEthiopian(
    now.getFullYear(),
    now.getMonth() + 1,
    now.getDate()
  );

  let fiscalStartEthiopian, fiscalEndEthiopian;
  // If today's Ethiopian date is before July 8, then we are still in the previous fiscal year.
  // if (ethMonth < 7 || (ethMonth === 7 && ethDay < 8)) {
  //   fiscalStartEthiopian = [ethYear - 1, 10, 30];
  //   fiscalEndEthiopian   = [ethYear, 11, 1];
  // } else {
  //   fiscalStartEthiopian = [ethYear, 10, 30];
  //   fiscalEndEthiopian   = [ethYear + 1, 11, 1];
  // }

  fiscalStartEthiopian = [ethYear, 11, 1];
  fiscalEndEthiopian = [ethYear + 1, 10, 30];

  //   sene meskerem tirr
  // et 16  17        17
  // gr 24  24        25

  // Convert Ethiopian fiscal boundaries to Gregorian.
  // toGregorian is assumed to return an array: [year, month, day]
  const [gsYear, gsMonth, gsDay] = toGregorian(...fiscalStartEthiopian);
  const [geYear, geMonth, geDay] = toGregorian(...fiscalEndEthiopian);

  // Create Gregorian Date objects (note: JavaScript months are 0-indexed)
  // const fiscalStartDate = new Date(gsYear, gsMonth - 1, gsDay);
  // const fiscalEndDate = new Date(geYear, geMonth - 1, geDay, 23, 59, 59, 999);

  const fiscalStartYear = ethMonth >= 11 ? ethYear + 1 : ethYear;

  return { ethMonth, fiscalStartYear };
}

const getCurrentYearProgress = async (req, res) => {
  try {
    const { ethMonth, fiscalStartYear } = getFiscalBoundaries();
    console.log("Fiscal Start Year (Ethiopian):", fiscalStartYear);

    // Aggregation pipeline:
    const data = await Enrollment.aggregate([
      // Join schedule details.
      {
        $lookup: {
          from: "schedules",
          localField: "schedule_id",
          foreignField: "_id",
          as: "scheduleDetails",
        },
      },
      { $unwind: "$scheduleDetails" },
      // Unwind enrollment arrays.
      { $unwind: "$requests" },
      { $unwind: "$requests.trainees" },
      // Only consider enrollments with Completed status.
      { $match: { "requests.trainees.status": "Completed" } },
      // Extract Ethiopian date parts from scheduleDetails.start_date_ec (format "DD/MM/YYYY")
      {
        $addFields: {
          ethiopian: {
            day: {
              $toInt: {
                $arrayElemAt: [
                  { $split: ["$scheduleDetails.start_date_ec", "/"] },
                  0,
                ],
              },
            },
            month: {
              $toInt: {
                $arrayElemAt: [
                  { $split: ["$scheduleDetails.start_date_ec", "/"] },
                  1,
                ],
              },
            },
            year: {
              $toInt: {
                $arrayElemAt: [
                  { $split: ["$scheduleDetails.start_date_ec", "/"] },
                  2,
                ],
              },
            },
          },
        },
      },
      // Filter for enrollments falling within the Ethiopian fiscal year.
      {
        $match: {
          $or: [
            {
              "ethiopian.year": fiscalStartYear + 1,
              "ethiopian.month": { $gte: 11 },
            },
            {
              "ethiopian.year": fiscalStartYear,
              "ethiopian.month": { $lte: 10 },
            },
          ],
        },
      },
      // Group by the extracted Ethiopian month and count trainees.
      {
        $group: {
          _id: "$ethiopian.month",
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // Map Ethiopian month numbers to month names.
    // Adjust names if needed.
    const ethiopianMonths = {
      1: "Meskerem",
      2: "Tikimt",
      3: "Hidar",
      4: "Tahsas",
      5: "Tir",
      6: "Yekatit",
      7: "Megabit",
      8: "Miazia",
      9: "Ginbot",
      10: "Sene",
      11: "Hamle",
      12: "Nehase",
      13: "Pagume",
    };

    // Reorder results to follow the Ethiopian fiscal year order:
    // Fiscal year starts in November: 11, 12, then 1 ... 10.
    const fiscalOrder = [11, 12, 13, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const formattedResult = fiscalOrder.map((m) => {
      const found = data.find((item) => item._id === m);
      return {
        month: ethiopianMonths[m] || m,
        count: found ? found.count : 0,
      };
    });

    // Construct a title with the fiscal boundaries in Ethiopian date format.
    const fiscalStartStr = `01/11/${fiscalStartYear}`;
    const fiscalEndStr = `30/10/${fiscalStartYear + 1}`;
    // const now = new Date();
    // const { ethiopianMonth } = toEthiopianDate(now);
    const currentMonthIndex = fiscalOrder.indexOf(ethMonth);

    res.status(200).json({
      success: true,
      title: `Progress for ${fiscalStartYear} Fiscal Year`,
      legend: "Monthly Count",
      data: formattedResult,
      currentMonthIndex,
    });
    console.log(
      "Current Year Progress (Ethiopian Fiscal):",
      formattedResult,
      currentMonthIndex
    );
  } catch (err) {
    console.error("Error fetching current year progress:", err);
    res.status(500).json({
      success: false,
      message: "An error occurred while fetching current year progress.",
      error: err.message,
    });
  }
};
// Backend controller function

const updateTraineeStatus = async (req, res) => {
  const { scheduleId, traineeIds, status } = req.body;

  if (!["Completed", "Incomplete", "Canceled"].includes(status)) {
    // Added "Canceled"
    return res.status(400).json({ message: "Invalid status" });
  }

  try {
    const enrollment = await Enrollment.findOne({ schedule_id: scheduleId });
    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found" });
    }

    enrollment.requests.forEach((request) => {
      request.trainees.forEach((trainee) => {
        if (traineeIds.includes(trainee.trainee_id.toString())) {
          trainee.status = status;
        }
      });
    });

    await enrollment.save();
    res.status(200).json({ message: "Status updated successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating trainee status" });
  }
};

const approveEnrollment = async (req, res) => {
  const { scheduleId } = req.body;

  if (!scheduleId) {
    return res.status(400).json({
      message: "Invalid input. Provide a valid scheduleId.",
    });
  }

  try {
    // Find the enrollment by schedule ID
    const enrollment = await Enrollment.findOne({ schedule_id: scheduleId });
    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found." });
    }

    // Check if any trainee still has the "Enrolled" status
    const hasEnrolledTrainees = enrollment.requests.some((request) =>
      request.trainees.some((trainee) => trainee.status === "Enrolled")
    );

    if (hasEnrolledTrainees) {
      return res.status(400).json({
        message:
          "There are trainees with 'Enrolled' status. Update their status before approval.",
      });
    }

    // Mark the enrollment as approved
    enrollment.approved = true;
    await enrollment.save();

    res.status(200).json({
      message:
        "Enrollment marked as approved. All trainee statuses updated successfully.",
    });
  } catch (error) {
    console.error("Error approving enrollment:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

const getAttendanceSheet = async (req, res) => {
  const { scheduleId } = req.params;

  if (!scheduleId) {
    return res.status(400).json({
      message: "Invalid input. Provide a valid scheduleId.",
    });
  }

  try {
    // Fetch the enrollment document and populate necessary fields.
    const enrollment = await Enrollment.findOne({ schedule_id: scheduleId })
      .populate({
        path: "requests.request_id",
        select: "org_id request_date_ec",
        populate: {
          path: "org_id",

          select: "org_name_en", // Fetching organization name
        },
      })
      .populate({
        path: "requests.trainees.trainee_id",
        select: "first_name middle_name last_name phone",
      })
      .populate({
        path: "schedule_id",
        select:
          "schedule_name start_date_gc end_date_gc role_id trainer_id room_id training_type schedule_status",
        populate: [
          { path: "role_id", select: "role_name.en short_name module_ids" },
          { path: "trainer_id", select: "first_name middle_name last_name" },
        ],
      });

    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found." });
    }

    // Destructure schedule details.
    const schedule = enrollment.schedule_id;
    const {
      schedule_name,
      start_date_gc,
      end_date_gc,
      role_id,
      room_id,
      trainer_id,
    } = schedule;

    // Compute trainer full names (comma-separated if multiple)
    const trainerFullNames =
      trainer_id && trainer_id.length > 0
        ? trainer_id
            .map(
              (trainer) =>
                `${trainer.first_name.en} ${trainer.middle_name.en} ${trainer.last_name.en}`
            )
            .join(", ")
        : "";

    // Use the first room in room_id array (assuming there is at least one)
    const roomId = Array.isArray(room_id) ? room_id[0] : room_id;
    console.log("Room ID:", roomId);
    const roomIdToMatch = mongoose.Types.ObjectId.isValid(roomId)
      ? new mongoose.Types.ObjectId(roomId)
      : roomId;

    // Initialize training center info.
    let trainingCenterInfo = "N/A";
    if (roomId) {
      // Aggregation pipeline to fetch concatenated training center information.
      const trainingCenterResult = await TrainingCenter.aggregate([
        { $unwind: "$buildings" },
        { $unwind: "$buildings.floors" },
        { $unwind: "$buildings.floors.rooms" },
        {
          $match: {
            "buildings.floors.rooms._id": roomIdToMatch,
          },
        },
        {
          $project: {
            concatenatedInfo: {
              $concat: [
                { $ifNull: ["$locationName", ""] },
                " - Building: ",
                { $ifNull: ["$buildings.buildingName", ""] },
                " - Floor: ",
                {
                  $toString: { $ifNull: ["$buildings.floors.floorNumber", ""] },
                },
                " - Room: ",
                {
                  $toString: {
                    $ifNull: ["$buildings.floors.rooms.roomNumber", ""],
                  },
                },
              ],
            },
          },
        },
      ]);

      console.log("Training center result:", trainingCenterResult);
      if (trainingCenterResult && trainingCenterResult.length > 0) {
        trainingCenterInfo = trainingCenterResult[0].concatenatedInfo;
      }
    }

    // Define weekdays for attendance.
    const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
    const attendanceSheet =
      enrollment.requests
        ?.map((request) => {
          return request.trainees?.map((trainee) => {
            const traineeDetails = trainee.trainee_id;
            const fullName =
              `${traineeDetails.first_name.en} ${traineeDetails.middle_name.en} ${traineeDetails.last_name.en}`.trim();
            const organization =
              request.request_id.org_id?.org_name_en || "N/A";

            // Generate fixed attendance data for each day

            const attendanceData = weekdays.map((day) => ({
              day,
              morning: trainee.status === "Enrolled" ? "" : "",
              afternoon: trainee.status === "Enrolled" ? "" : "",
            }));
            return {
              traineeId: traineeDetails._id,
              fullName,
              phone: traineeDetails.phone,
              organization,
              attendanceData,
            };
          });
        })
        .flat() || [];

    res.status(200).json({
      scheduleId,
      scheduleDetails: {
        title: schedule_name,
        roleName:
          role_id && role_id.role_name.en ? role_id.role_name.en.en : "",
        trainerNames: trainerFullNames,
        startDate: start_date_gc || "",
        endDate: end_date_gc || "",
        room: trainingCenterInfo !== "N/A" ? trainingCenterInfo : "",
        trainingType: schedule.training_type,
        scheduleStatus: schedule.schedule_status,
      },
      attendanceSheet,
    });
  } catch (error) {
    console.error("Error fetching attendance sheet:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

exports.generateReport = async (req, res) => {
  const { startDate, endDate } = req.query; // Accept date range as query parameters

  if (!startDate || !endDate) {
    return res
      .status(400)
      .json({ message: "Both startDate and endDate are required" });
  }

  try {
    // Aggregation pipeline
    const report = await Schedule.aggregate([
      {
        $match: {
          start_date: { $gte: new Date(startDate) },
          end_date: { $lte: new Date(endDate) },
        },
      },
      {
        $lookup: {
          from: "enrollments",
          localField: "_id",
          foreignField: "schedule_id",
          as: "enrollments",
        },
      },
      {
        $unwind: "$enrollments",
      },
      {
        $unwind: "$enrollments.requests",
      },
      {
        $unwind: "$enrollments.requests.trainees",
      },
      {
        $lookup: {
          from: "trainees",
          localField: "enrollments.requests.trainees.trainee_id",
          foreignField: "_id",
          as: "trainee_details",
        },
      },
      {
        $unwind: "$trainee_details",
      },
      {
        $lookup: {
          from: "roles",
          localField: "role_id",
          foreignField: "_id",
          as: "role",
        },
      },
      {
        $unwind: "$role",
      },
      {
        $group: {
          _id: {
            budgetYear: { $year: "$start_date" }, // Group by budget year
            role: "$role.name", // Group by role name
            gender: "$trainee_details.gender.en", // Group by gender
          },
          count: { $sum: 1 }, // Count trainees
        },
      },
      {
        $group: {
          _id: {
            budgetYear: "$_id.budgetYear",
            role: "$_id.role",
          },
          genderBreakdown: {
            $push: {
              gender: "$_id.gender",
              count: "$count",
            },
          },
          total: { $sum: "$count" }, // Total trainees for the role
        },
      },
      {
        $group: {
          _id: "$_id.budgetYear",
          roles: {
            $push: {
              role: "$_id.role",
              genderBreakdown: "$genderBreakdown",
              total: "$total",
            },
          },
          grandTotal: { $sum: "$total" }, // Grand total for all roles
        },
      },
      { $sort: { _id: 1 } }, // Sort by budget year
    ]);

    res.status(200).json(report);
  } catch (error) {
    console.error("Error generating report:", error);
    res.status(500).json({ message: "Error generating report", error });
  }
};

// Check if a schedule is occupied by enrollment
const checkScheduleOccupied = async (req, res) => {
  const { scheduleId } = req.params;
  try {
    const isOccupied = await Enrollment.exists({ schedule_id: scheduleId });
    if (isOccupied) {
      return res
        .status(400)
        .json({ message: "This schedule is occupied by enrollment." });
    }
    res.status(200).json({ message: "Schedule can be deleted." });
  } catch (error) {
    res.status(500).json({ message: "Error checking schedule status", error });
  }
};

const getAllTraineesByRole = async (req, res) => {
  try {
    const data = await Enrollment.aggregate([
      // Unwind the requests array to process each request separately
      { $unwind: "$requests" },
      // Unwind the trainees array to process each trainee separately
      { $unwind: "$requests.trainees" },
      // Match only trainees with status "Completed"
      { $match: { "requests.trainees.status": "Completed" } },
      // Lookup to join the Role collection and fetch role_name.en.en
      {
        $lookup: {
          from: "requests", // Collection name for the Request model
          localField: "requests.request_id",
          foreignField: "_id",
          as: "requestDetails",
        },
      },
      // Unwind the requestDetails array
      { $unwind: "$requestDetails" },
      // Lookup to join the Role collection
      {
        $lookup: {
          from: "roles", // Collection name for the Role model
          localField: "requestDetails.details.role_id",
          foreignField: "_id",
          as: "roleDetails",
        },
      },
      // Unwind the roleDetails array
      { $unwind: "$roleDetails" },
      // Group by role_name.en.en and count the number of trainees
      {
        $group: {
          _id: "$roleDetails.short_name", // Group by role_name.en
          totalTrainees: { $sum: 1 }, // Count the number of trainees
        },
      },
      // Project the result into a cleaner format
      {
        $project: {
          _id: 0, // Exclude the _id field from the output
          short_name: "$_id", // Rename _id to role_name.en
          totalTrainees: 1, // Include totalTrainees in the output
        },
      },
    ]);

    res.status(200).json({
      sucess: true,
      title: "Total Trainees by Role",
      data: data,
    });

    console.log("Completed Trainees by Role:", data);

    return data;
  } catch (err) {
    console.error(
      "Error fetching completed trainees by role from enrollment controller:",
      err
    );
    res.status(500).json({
      success: false,
      message:
        "An error occured while fetching completed trainees by role from enrollment controller.",
      error: err.message,
    });
  }
};

const getCurrentYearTraineesByRole = async (req, res) => {
  try {
    const { fiscalStartYear } = getFiscalBoundaries();
    console.log("Fiscal Start Year (Ethiopian):", fiscalStartYear);

    const data = await Enrollment.aggregate([
      // Join schedule details from the schedules collection.
      {
        $lookup: {
          from: "schedules",
          localField: "schedule_id",
          foreignField: "_id",
          as: "scheduleDetails",
        },
      },
      { $unwind: "$scheduleDetails" },
      // Unwind requests and trainees arrays.
      { $unwind: "$requests" },
      { $unwind: "$requests.trainees" },
      // Only consider enrollments where the trainee's status is Completed.
      { $match: { "requests.trainees.status": "Completed" } },
      // Extract Ethiopian date parts from scheduleDetails.start_date_ec (format "DD/MM/YYYY")
      {
        $addFields: {
          ethiopian: {
            day: {
              $toInt: {
                $arrayElemAt: [
                  { $split: ["$scheduleDetails.start_date_ec", "/"] },
                  0,
                ],
              },
            },
            month: {
              $toInt: {
                $arrayElemAt: [
                  { $split: ["$scheduleDetails.start_date_ec", "/"] },
                  1,
                ],
              },
            },
            year: {
              $toInt: {
                $arrayElemAt: [
                  { $split: ["$scheduleDetails.start_date_ec", "/"] },
                  2,
                ],
              },
            },
          },
        },
      },
      // Filter to include only enrollments that fall within the Ethiopian fiscal year.
      // Fiscal year is defined as:
      //   - For records in the fiscal start year, only those with month >= 11.
      //   - For records in the next year (fiscalStartYear + 1), only those with month <= 10.
      {
        $match: {
          $or: [
            {
              "ethiopian.year": fiscalStartYear + 1,
              "ethiopian.month": { $gte: 11 },
            },
            {
              "ethiopian.year": fiscalStartYear,
              "ethiopian.month": { $lte: 10 },
            },
          ],
        },
      },
      // Optionally join Request details if needed.
      {
        $lookup: {
          from: "requests",
          localField: "requests.request_id",
          foreignField: "_id",
          as: "requestDetails",
        },
      },
      { $unwind: "$requestDetails" },
      // Lookup Role details based on the role_id stored inside requestDetails.details.
      {
        $lookup: {
          from: "roles",
          localField: "requestDetails.details.role_id",
          foreignField: "_id",
          as: "roleDetails",
        },
      },
      { $unwind: "$roleDetails" },
      // Group by the role's short_name and count the number of trainees.
      {
        $group: {
          _id: "$roleDetails.short_name",
          totalTrainees: { $sum: 1 },
        },
      },
      // Format the output.
      {
        $project: {
          _id: 0,
          short_name: "$_id",
          totalTrainees: 1,
        },
      },
    ]);

    res.status(200).json({
      success: true,
      title: `Trainees by Role ${fiscalStartYear} Fiscal Year`,
      data: data,
    });
    console.log(
      "Trainees by Role for Ethiopian Fiscal Year has been collected:",
      data
    );
  } catch (err) {
    console.error(
      "Error fetching completed trainees by role from enrollment controller:",
      err
    );
    res.status(500).json({
      success: false,
      message: "An error occurred while fetching completed trainees by role.",
      error: err.message,
    });
  }
};

// Controller to check if a schedule is approved
const isApproved = async (req, res) => {
  const { scheduleId } = req.params;

  if (!scheduleId) {
    return res.status(400).json({ message: "Invalid schedule ID." });
  }

  try {
    // Find enrollment by scheduleId
    const enrollment = await Enrollment.findOne({ schedule_id: scheduleId });

    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found." });
    }

    // Return the approval status
    res.status(200).json({ isApproved: enrollment.approved });
  } catch (error) {
    console.error("Error checking approval status:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

const getCompletedTrainees = async (req, res) => {
  const { scheduleId } = req.params;

  if (!scheduleId) {
    return res.status(400).json({
      message: "Invalid input. Provide a valid scheduleId.",
    });
  }

  try {
    const enrollment = await Enrollment.findOne({ schedule_id: scheduleId })
      .populate({
        path: "schedule_id",
        select:
          "schedule_name start_date end_date role_id room_id training_type",
        populate: [
          { path: "role_id", select: "role_name.en.en" },
          { path: "room_id", select: "room_name" },
        ],
      })
      // Populate the Request referenced by each element in the "requests" array
      .populate({
        path: "requests.request_id",
        populate: {
          path: "org_id",
          select: "org_name_en org_name_am",
        },
      })
      .populate({
        path: "requests.trainees.trainee_id",
        select: "first_name middle_name last_name phone",
      });

    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found." });
    }

    // Debug: Log requests to verify organization population
    console.log(
      "Enrollment Requests:",
      JSON.stringify(enrollment.requests, null, 2)
    );

    const schedule = enrollment.schedule_id;
    const scheduleDetails = {
      title: schedule.schedule_name,
      roleName: schedule.role_id?.role_name.en || "N/A",
      startDate: schedule.start_date,
      endDate: schedule.end_date,
      room: schedule.room_id?.room_name || "N/A",
    };

    // For each request in enrollment, use the populated request_id to get the organization.
    const completedTrainees = enrollment.requests.reduce((acc, request) => {
      // Extract organization name from the populated Request's org_id
      const orgName =
        request.request_id && request.request_id.org_id
          ? request.request_id.org_id.org_name_en ||
            request.request_id.org_id.org_name_am ||
            "N/A"
          : "N/A";

      // Filter and map trainees with status "Completed"
      const completed = request.trainees
        .filter((trainee) => trainee.status === "Completed")
        .map((trainee) => {
          const traineeDetails = trainee.trainee_id;
          const fullName = `${
            traineeDetails.first_name?.en || traineeDetails.first_name
          } ${traineeDetails.middle_name?.en || traineeDetails.middle_name} ${
            traineeDetails.last_name?.en || traineeDetails.last_name
          }`.trim();

          return {
            traineeId: traineeDetails._id,
            fullName,
            phone: traineeDetails.phone,
            certificate_status: trainee.certificate_status,
            approved_date: trainee.approved_date,
            organization: orgName, // Set the organization name here
          };
        });

      return acc.concat(completed);
    }, []);

    return res.status(200).json({
      scheduleId,
      scheduleDetails,
      completedTrainees,
    });
  } catch (error) {
    console.error("Error fetching completed trainees:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

const getAllCompletedTrainees = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({})
      .populate({
        path: "schedule_id",
        select:
          "schedule_name start_date end_date role_id room_id training_type",
        populate: [
          { path: "role_id", select: "role_name.en" },
          { path: "room_id", select: "room_name" },
        ],
      })
      .populate({
        path: "requests.request_id",
        populate: {
          path: "org_id",
          select: "org_name_en org_name_am",
        },
      })
      .populate({
        path: "requests.trainees.trainee_id",
        select: "first_name middle_name last_name phone",
      });

    if (!enrollments || enrollments.length === 0) {
      return res.status(404).json({ message: "No enrollments found." });
    }

    let completedTrainees = [];

    enrollments.forEach((enrollment) => {
      enrollment.requests.forEach((request) => {
        const orgName =
          request.request_id && request.request_id.org_id
            ? request.request_id.org_id.org_name_en ||
              request.request_id.org_id.org_name_am ||
              "N/A"
            : "N/A";

        const completed = request.trainees
          .filter((trainee) => trainee.status === "Completed")
          .map((trainee) => {
            const traineeDetails = trainee.trainee_id;
            const fullName = `${
              traineeDetails.first_name?.en ||
              traineeDetails.first_name ||
              "N/A"
            } ${
              traineeDetails.middle_name?.en || traineeDetails.middle_name || ""
            } ${
              traineeDetails.last_name?.en || traineeDetails.last_name || ""
            }`.trim();

            return {
              traineeId: traineeDetails._id,
              fullName,
              phone: traineeDetails.phone,
              certificate_status: trainee.certificate_status,
              approved_date: trainee.approved_date,
              organization: orgName,
              schedule: enrollment.schedule_id.schedule_name || "N/A",
            };
          });

        completedTrainees = completedTrainees.concat(completed);
      });
    });

    return res.status(200).json({ completedTrainees });
  } catch (error) {
    console.error("Error fetching all completed trainees:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

const getUniqueYears = async (req, res) => {
  try {
    // Fetch years from request_date_ec in Request model
    const requestYears = await Request.distinct("request_date_ec");

    // Fetch years from start_date_ec and end_date_ec in Schedule model
    const scheduleYears = await Schedule.distinct("start_date_ec");
    const endYears = await Schedule.distinct("end_date_ec");

    // Extract the year part (yyyy) from all date fields
    const extractYear = (dateStr) => dateStr.split("/")[2]; // Assuming format is 'dd/mm/yyyy'

    let allYears = [
      ...requestYears.map(extractYear),
      ...scheduleYears.map(extractYear),
      ...endYears.map(extractYear),
    ];

    // Remove duplicates and sort in descending order
    const uniqueYears = [...new Set(allYears)].sort((a, b) => b - a);

    res.status(200).json({ years: uniqueYears });
  } catch (error) {
    console.error("Error fetching unique years:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const getCompletedTraineesNotIssuedByYear = async (req, res) => {
  try {
    const { year } = req.params;
    if (!year || isNaN(year)) {
      return res.status(400).json({ message: "Invalid year provided." });
    }

    // Find enrollments where the schedule year matches the provided year
    const enrollments = await Enrollment.find({})
      .populate({
        path: "schedule_id",
        select:
          "schedule_name start_date_ec end_date_ec role_id room_id training_type",
        populate: [
          { path: "role_id", select: "role_name.en" },
          { path: "room_id", select: "room_name" },
        ],
      })
      .populate({
        path: "requests.request_id",
        populate: {
          path: "org_id",
          select: "org_name_en org_name_am",
        },
      })
      .populate({
        path: "requests.trainees.trainee_id",
        select: "first_name middle_name last_name phone",
      });

    if (!enrollments || enrollments.length === 0) {
      return res
        .status(404)
        .json({ message: "No enrollments found for the provided year." });
    }

    let completedTrainees = [];

    enrollments.forEach((enrollment) => {
      const scheduleStartYear =
        enrollment.schedule_id?.start_date_ec?.split("/")[2];
      const scheduleEndYear =
        enrollment.schedule_id?.end_date_ec?.split("/")[2];

      if (scheduleStartYear === year || scheduleEndYear === year) {
        enrollment.requests.forEach((request) => {
          const orgName =
            request.request_id && request.request_id.org_id
              ? request.request_id.org_id.org_name_en ||
                request.request_id.org_id.org_name_am ||
                "N/A"
              : "N/A";

          const completed = request.trainees
            .filter(
              (trainee) =>
                trainee.status === "Completed" &&
                trainee.certificate_status === "Not Issued"
            )
            .map((trainee) => {
              const traineeDetails = trainee.trainee_id;
              const fullName = `${
                traineeDetails.first_name?.en ||
                traineeDetails.first_name ||
                "N/A"
              } ${
                traineeDetails.middle_name?.en ||
                traineeDetails.middle_name ||
                ""
              } ${
                traineeDetails.last_name?.en || traineeDetails.last_name || ""
              }`.trim();

              return {
                enrollmentId: enrollment._id, // Ensure this is included
                requestId: request.request_id?._id || "",
                traineeId: traineeDetails._id,
                fullName,
                phone: traineeDetails.phone,
                certificate_status: trainee.certificate_status,
                approved_date: trainee.approved_date,
                organization: orgName,
                schedule: enrollment.schedule_id.schedule_name || "N/A",
              };
            });

          completedTrainees = completedTrainees.concat(completed);
        });
      }
    });

    return res.status(200).json({ completedTrainees });
  } catch (error) {
    console.error("Error fetching completed trainees by year:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

const issuedTrainee = async (req, res) => {
  try {
    const { enrollmentId, requestId, traineeId } = req.body;
    if (!enrollmentId || !requestId || !traineeId) {
      return res.status(400).json({
        message: "EnrollmentId, requestId, and traineeId are required.",
      });
    }

    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "Unauthorized." });
    }

    // Optionally, check that the trainee exists (without needing the name)
    const trainee = await Trainee.findById(traineeId).select("_id");
    if (!trainee) {
      return res.status(404).json({ message: "Trainee not found." });
    }

    // Update the certificate status in the Enrollment model
    const result = await Enrollment.updateOne(
      {
        _id: enrollmentId,
        "requests.request_id": requestId,
        "requests.trainees.trainee_id": traineeId,
      },
      {
        $set: {
          "requests.$[req].trainees.$[elem].certificate_status": "Issued",
          "requests.$[req].trainees.$[elem].approved_by": req.user.id,
          "requests.$[req].trainees.$[elem].approved_date": new Date(),
        },
      },
      {
        arrayFilters: [
          { "req.request_id": requestId },
          {
            "elem.trainee_id": traineeId,
            "elem.certificate_status": "Not Issued",
          },
        ],
      }
    );

    if (result.nModified === 0) {
      return res
        .status(404)
        .json({ message: "Trainee not found or already approved." });
    }

    // Fetch the Enrollment to obtain the schedule_id
    const enrollment = await Enrollment.findById(enrollmentId).select(
      "schedule_id"
    );
    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found." });
    }
    const scheduleId = enrollment.schedule_id;

    // Create a new log entry based on the updated log schema
    const newLog = new Log({
      userId: req.user.id,
      action: "Issued Certificate",
      enrollmentId: enrollmentId,
      scheduleId: scheduleId,
      traineeId: traineeId,
      requestId: requestId,
      additionalInfo: "Certificate issued successfully.",
    });

    await newLog.save();

    return res
      .status(200)
      .json({ message: "Trainee approved successfully.", result });
  } catch (error) {
    console.error("Error approving trainee:", error);
    return res
      .status(500)
      .json({ message: "Internal server error.", error: error.message });
  }
};

const getIssuedTraineesByApprover = async (req, res) => {
  try {
    const { year } = req.params;
    const approverId = req.user.id; // Get the logged-in user ID

    if (!year || isNaN(year)) {
      return res.status(400).json({ message: "Invalid year provided." });
    }

    // Find enrollments
    const enrollments = await Enrollment.find({})
      .populate({
        path: "schedule_id",
        select:
          "schedule_name start_date_ec end_date_ec role_id room_id training_type",
        populate: [
          { path: "role_id", select: "role_name.en" },
          { path: "room_id", select: "room_name" },
        ],
      })
      .populate({
        path: "requests.request_id",
        populate: {
          path: "org_id",
          select: "org_name_en org_name_am",
        },
      })
      .populate({
        path: "requests.trainees.trainee_id",
        select: "first_name middle_name last_name phone",
      });

    if (!enrollments || enrollments.length === 0) {
      return res
        .status(404)
        .json({ message: "No enrollments found for the provided year." });
    }

    let issuedTrainees = [];

    enrollments.forEach((enrollment) => {
      const scheduleStartYear =
        enrollment.schedule_id?.start_date_ec?.split("/")[2];
      const scheduleEndYear =
        enrollment.schedule_id?.end_date_ec?.split("/")[2];

      if (scheduleStartYear === year || scheduleEndYear === year) {
        enrollment.requests.forEach((request) => {
          const orgName =
            request.request_id && request.request_id.org_id
              ? request.request_id.org_id.org_name_en ||
                request.request_id.org_id.org_name_am ||
                "N/A"
              : "N/A";

          const approvedTrainees = request.trainees
            .filter(
              (trainee) =>
                trainee.status === "Completed" &&
                trainee.certificate_status === "Issued" && // Filter only issued trainees
                trainee.approved_by?.toString() === approverId // Filter by logged-in user
            )
            .map((trainee) => {
              const traineeDetails = trainee.trainee_id;
              const fullName = `${
                traineeDetails.first_name?.en ||
                traineeDetails.first_name ||
                "N/A"
              } ${
                traineeDetails.middle_name?.en ||
                traineeDetails.middle_name ||
                ""
              } ${
                traineeDetails.last_name?.en || traineeDetails.last_name || ""
              }`.trim();

              return {
                enrollmentId: enrollment._id,
                requestId: request.request_id?._id || "",
                traineeId: traineeDetails._id,
                fullName,
                phone: traineeDetails.phone,
                certificate_status: trainee.certificate_status,
                approved_date: trainee.approved_date,
                approved_by: trainee.approved_by, // Include approver ID for reference
                organization: orgName,
                schedule: enrollment.schedule_id.schedule_name || "N/A",
              };
            });

          issuedTrainees = issuedTrainees.concat(approvedTrainees);
        });
      }
    });

    return res.status(200).json({ issuedTrainees });
  } catch (error) {
    console.error("Error fetching issued trainees by approver:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

const unIssuedTrainee = async (req, res) => {
  try {
    const { enrollmentId, requestId, traineeId } = req.body;
    if (!enrollmentId || !requestId || !traineeId) {
      return res.status(400).json({
        message: "EnrollmentId, requestId, and traineeId are required.",
      });
    }

    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "Unauthorized." });
    }

    // Optionally, check that the trainee exists (without needing the name)
    const trainee = await Trainee.findById(traineeId).select("_id");
    if (!trainee) {
      return res.status(404).json({ message: "Trainee not found." });
    }

    // Update the certificate status in the Enrollment model
    const result = await Enrollment.updateOne(
      {
        _id: enrollmentId,
        "requests.request_id": requestId,
        "requests.trainees.trainee_id": traineeId,
      },
      {
        $set: {
          "requests.$[req].trainees.$[elem].certificate_status": "Not Issued",
          "requests.$[req].trainees.$[elem].approved_by": null,
          "requests.$[req].trainees.$[elem].approved_date": null,
        },
      },
      {
        arrayFilters: [
          { "req.request_id": requestId },
          {
            "elem.trainee_id": traineeId,
            "elem.certificate_status": "Issued",
          },
        ],
      }
    );

    if (result.nModified === 0) {
      return res
        .status(404)
        .json({ message: "Trainee not found or already not issued." });
    }

    // Fetch the Enrollment to obtain the schedule_id
    const enrollment = await Enrollment.findById(enrollmentId).select(
      "schedule_id"
    );
    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found." });
    }
    const scheduleId = enrollment.schedule_id;

    // Create a new log entry based on the updated log schema
    const newLog = new Log({
      userId: req.user.id,
      action: "Un-Issued Certificate",
      enrollmentId: enrollmentId,
      scheduleId: scheduleId,
      traineeId: traineeId,
      requestId: requestId,
      additionalInfo: "Certificate un-issued successfully.",
    });

    await newLog.save();

    return res.status(200).json({
      message: "Trainee certificate status updated to Not Issued.",
      result,
    });
  } catch (error) {
    console.error("Error un-issuing trainee:", error);
    return res
      .status(500)
      .json({ message: "Internal server error.", error: error.message });
  }
};

const getEnrolledTraineesReport = async (req, res) => {
  try {
    const { scheduleId } = req.params; // Use scheduleId from the route
    console.log("Fetching enrolled trainees report for schedule:", scheduleId);

    // Find enrollments matching the scheduleId (in the DB, the field is named schedule_id)
    const enrollments = await Enrollment.find({ schedule_id: scheduleId })
      .populate({
        path: "schedule_id",
        select: "role_id",
        populate: {
          path: "role_id",
          select: "role_name.en",
        },
      })
      .populate({
        path: "requests.request_id",
        select: "reference_number request_date_ec org_id",
        populate: {
          path: "org_id",
          select: "org_name_en org_name_am focal_person location",
        },
      })
      .populate({
        path: "requests.trainees.trainee_id",
        select: "first_name middle_name last_name phone email",
      });

    console.log("Enrollments found:", enrollments.length);
    if (enrollments.length === 0) {
      console.log("No enrollments found for schedule:", scheduleId);
    } else {
      enrollments.forEach((enrollment, eIndex) => {
        console.log(`Enrollment ${eIndex}: _id=${enrollment._id}`);
        enrollment.requests.forEach((request, rIndex) => {
          console.log(
            `  Request ${rIndex}: request_id=${JSON.stringify(
              request.request_id
            )}`
          );
          request.trainees.forEach((tObj, tIndex) => {
            console.log(`    Trainee ${tIndex}: status=${tObj.status}`);
          });
        });
      });
    }

    // Build report data: one entry per trainee with status "Enrolled"
    const reportData = [];
    enrollments.forEach((enrollment) => {
      const scheduleRole =
        enrollment.schedule_id &&
        enrollment.schedule_id.role_id &&
        enrollment.schedule_id.role_id.role_name.en
          ? enrollment.schedule_id.role_id.role_name.en
          : "N/A";

      enrollment.requests.forEach((request) => {
        request.trainees.forEach((traineeObj) => {
          if (
            traineeObj.status &&
            traineeObj.status.trim().toLowerCase() === "enrolled"
          ) {
            const org =
              request.request_id && request.request_id.org_id
                ? request.request_id.org_id
                : {};
            const fullName = `${
              traineeObj.trainee_id && traineeObj.trainee_id.first_name
                ? traineeObj.trainee_id.first_name.en
                : ""
            } ${
              traineeObj.trainee_id && traineeObj.trainee_id.middle_name
                ? traineeObj.trainee_id.middle_name.en
                : ""
            } ${
              traineeObj.trainee_id && traineeObj.trainee_id.last_name
                ? traineeObj.trainee_id.last_name.en
                : ""
            }`.trim();

            reportData.push({
              trainee_id: traineeObj.trainee_id
                ? traineeObj.trainee_id._id
                : null,
              full_name: fullName,
              phone: traineeObj.trainee_id
                ? traineeObj.trainee_id.phone
                : "N/A",
              email: traineeObj.trainee_id
                ? traineeObj.trainee_id.email
                : "N/A",
              organization: {
                name_eng: org.org_name_en || "Unknown",
                name_am: org.org_name_am || "Unknown",
                focal_person: org.focal_person || "N/A",
                focal_phone: org.focal_phone || "N/A",
                location: org.location || "N/A",
              },
              certificate_status: traineeObj.certificate_status || "N/A",
              role: scheduleRole,
            });
          }
        });
      });
    });

    console.log("Report Data Count:", reportData.length);
    res.status(200).json({ success: true, data: reportData });
  } catch (error) {
    console.error("Error fetching enrolled trainees report:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = {
  getEnrollmentsBySchedule,
  getIssuedTraineesByApprover,
  getEnrollmentById,
  updateEnrollment,
  deleteEnrollment,
  getEligibleTraineesForEnrollment,
  createOrUpdateEnrollment,
  getEligibleTraineesForEnrollment,
  unenrollTrainees,
  getEnrolledTrainees,
  countActiveTrainees,
  get5YearTraineeCount,
  getCurrentYearProgress,
  getAllTraineesByRole,
  getCurrentYearTraineesByRole,
  isApproved,
  updateTraineeStatus,
  approveEnrollment,
  getAttendanceSheet,
  checkScheduleOccupied,
  getCompletedTrainees,
  getAllCompletedTrainees,
  getUniqueYears,
  getCompletedTraineesNotIssuedByYear,
  issuedTrainee,
  unIssuedTrainee,
  getEnrolledTraineesReport,
};
