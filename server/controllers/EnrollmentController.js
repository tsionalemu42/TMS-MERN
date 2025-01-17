const Enrollment = require("../models/Enrollment");
//const Schedule = require("../models/Schedule"); // To verify if schedule exists
//const Request = require("../models/Request"); // To verify if requests exist
const Trainee = require("../models/Trainee"); // To verify if trainees exist
const mongoose = require("mongoose");
const Schedule = require("../models/Schedule");
const Request = require("../models/Request");

const createOrUpdateEnrollment = async (req, res) => {
  const { schedule_id, requests } = req.body;

  try {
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
          // Avoid duplicates for existing trainees
          const existingTraineeIds = new Set(
            existingRequest.trainees.map((t) => t.trainee_id.toString())
          );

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

        // Update enroll_status for trainees in the Request model
        await Promise.all(
          trainees.map((trainee) =>
            Request.updateOne(
              {
                _id: request_id,
                "details.trainee_id": trainee.trainee_id,
              },
              { $set: { "details.$.enroll_status": "Enrolled" } }
            )
          )
        );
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

      // Update enroll_status for all provided trainees in the Request model
      for (const reqPayload of requests) {
        for (const trainee of reqPayload.trainees) {
          await Request.updateOne(
            {
              _id: reqPayload.request_id,
              "details.trainee_id": trainee.trainee_id,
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

//     // Validate the schedule_id to ensure it's a valid ObjectId
//     if (!mongoose.Types.ObjectId.isValid(schedule_id)) {
//       return res.status(400).json({ message: "Invalid schedule ID format" });
//     }

//     // Find the schedule
//     const schedule = await Schedule.findById(schedule_id);
//     if (!schedule) {
//       return res.status(404).json({ message: "Schedule not found" });
//     }

//     const { training_type, role_id } = schedule;

//     // Find matching requests based on training_type, role_id, and enroll_status
//     const matchingRequests = await Request.find({
//       "details.training_type": training_type,
//       "details.role_id": role_id,
//       "details.enroll_status": "Pending",
//     }).populate("details.trainee_id", "first_name middle_name last_name phone");

//     // Extract trainees from matching requests
//     const eligibleTrainees = matchingRequests.flatMap((request) =>
//       request.details
//         .filter(
//           (detail) =>
//             detail.training_type === training_type &&
//             detail.role_id.equals(role_id) &&
//             detail.enroll_status === "Pending"
//         )
//         .map((detail) => {
//           const { first_name, middle_name, last_name, phone } = detail.trainee_id;

//           return {
//             trainee_id: detail.trainee_id._id,
//             full_name: `${first_name.en} ${middle_name?.en || ""} ${last_name.en}`.trim(),
//             phone: phone,
//             request_id: request._id,
//           };
//         })
//     );

//     // Return the eligible trainees in the response (even if it's an empty list)
//     if (eligibleTrainees.length === 0) {
//       return res.status(200).json([]); // Empty list with a 200 OK status
//     }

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

    // Fetch schedule details
    const schedule = await Schedule.findById(schedule_id);
    if (!schedule) {
      return res.status(404).json({ message: "Schedule not found" });
    }

    const { training_type, role_id } = schedule;

    // Fetch matching requests with trainee and organization populated
    const matchingRequests = await Request.find({
      "details.training_type": training_type,
      "details.role_id": role_id,
      "details.enroll_status": "Pending",
    })
      .populate("details.trainee_id", "first_name middle_name last_name phone")
      .populate("org_id", "org_name_eng"); // Populate organization name

    // Extract eligible trainees
    const eligibleTrainees = matchingRequests.flatMap((request) =>
      request.details
        .filter(
          (detail) =>
            detail.training_type === training_type &&
            detail.role_id.equals(role_id) &&
            detail.enroll_status === "Pending"
        )
        .map((detail) => {
          const { first_name, middle_name, last_name, phone } =
            detail.trainee_id || {};

          return {
            trainee_id: detail.trainee_id?._id || null,
            full_name: `${first_name?.en || ""} ${middle_name?.en || ""} ${
              last_name?.en || ""
            }`.trim(),
            phone: phone || "N/A",
            request_date: request.request_date || null,
            organization: request.org_id?.org_name_eng || "N/A",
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

    // Fetch enrollment details using the provided scheduleId
    const enrollment = await Enrollment.findOne({ schedule_id: scheduleId })
      .populate(
        "requests.trainees.trainee_id",
        "first_name middle_name last_name phone"
      )
      .populate("schedule_id", "name");

    // If no enrollment found, return an empty list
    if (!enrollment || enrollment.requests.length === 0) {
      return res.status(200).json([]); // Empty list with a 200 OK status
    }

    // Map the enrolled trainees
    const enrolledTrainees = [];

    // Iterate through the requests in the enrollment and map the trainees
    enrollment.requests.forEach((request) => {
      request.trainees.forEach((trainee) => {
        enrolledTrainees.push({
          trainee_id: trainee.trainee_id._id,
          full_name: `${trainee.trainee_id.first_name?.en || ""} ${
            trainee.trainee_id.middle_name?.en || ""
          } ${trainee.trainee_id.last_name?.en || ""}`,
          phone: trainee.trainee_id.phone,
          schedule_id: enrollment.schedule_id._id,
          schedule_name: enrollment.schedule_id.name,
          status: trainee.status,
          certificate_status: trainee.certificate_status,
        });
      });
    });

    res.status(200).json(enrolledTrainees);
  } catch (error) {
    console.error("Error fetching enrolled trainees:", error);
    res
      .status(500)
      .json({ message: "Internal server error. Please try again later." });
  }
};

// const unenrollTrainees = async (req, res) => {
//   try {
//     const { scheduleId, traineeIds } = req.body;

//     if (!scheduleId || !traineeIds?.length) {
//       return res
//         .status(400)
//         .json({ message: "Schedule ID and trainee IDs are required." });
//     }

//     const enrollment = await Enrollment.findOne({ schedule_id: scheduleId });

//     if (!enrollment) {
//       return res.status(404).json({ message: "Enrollment not found." });
//     }

//     // Iterate through requests in the enrollment to filter out unenrolled trainees
//     const updatedRequests = enrollment.requests.map((request) => {
//       // Filter out the trainees to be unenrolled
//       const remainingTrainees = request.trainees.filter(
//         (trainee) => !traineeIds.includes(trainee.trainee_id.toString())
//       );

//       const removedTrainees = request.trainees.filter((trainee) =>
//         traineeIds.includes(trainee.trainee_id.toString())
//       );

//       // Update the trainees list in the request
//       request.trainees = remainingTrainees;

//       // If no trainees are left in the request, mark the request for removal
//       const isRequestEmpty = remainingTrainees.length === 0;

//       // Update the enroll_status of the removed trainees in the Request model
//       const updatePromises = removedTrainees.map((trainee) =>
//         Request.updateOne(
//           {
//             _id: trainee.request_id,
//             "details.trainee_id": trainee.trainee_id,
//           },
//           { $set: { "details.$.enroll_status": "Pending" } }
//         )
//       );

//       return { request, isRequestEmpty, updatePromises };
//     });

//     // Remove empty requests from the enrollment
//     enrollment.requests = updatedRequests
//       .filter((r) => !r.isRequestEmpty) // Keep requests with trainees
//       .map((r) => r.request); // Extract the updated request objects

//     // Save updated enrollment after modifying trainees
//     await enrollment.save();

//     // Wait for all update operations to complete
//     const requestResults = await Promise.all(
//       updatedRequests.flatMap((r) => r.updatePromises)
//     );

//     res.status(200).json({
//       message: "Trainees unenrolled successfully.",
//       modified: {
//         enrollment: enrollment.requests.length,
//         requests: requestResults.length,
//       },
//     });
//   } catch (error) {
//     console.error("Error unenrolling trainees:", error);
//     res.status(500).json({ message: "Server error." });
//   }
// };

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
// Check if a schedule is occupied by enrollment
const checkScheduleOccupied = async (req, res) => {
  const { scheduleId } = req.params;
  try {
    const isOccupied = await Enrollment.exists({ schedule_id: scheduleId });
    if (isOccupied) {
      return res.status(400).json({ message: "This schedule is occupied by enrollment." });
    }
    res.status(200).json({ message: "Schedule can be deleted." });
  } catch (error) {
    res.status(500).json({ message: "Error checking schedule status", error });
  }
};


module.exports = {
  getEnrollmentsBySchedule,
  getEnrollmentById,
  updateEnrollment,
  deleteEnrollment,
  getEligibleTraineesForEnrollment,
  createOrUpdateEnrollment,
  getEligibleTraineesForEnrollment,
  unenrollTrainees,
  getEnrolledTrainees,
  checkScheduleOccupied,
};
