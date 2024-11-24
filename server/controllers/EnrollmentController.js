const Enrollment = require("../models/Enrollment");
//const Schedule = require("../models/Schedule"); // To verify if schedule exists
//const Request = require("../models/Request"); // To verify if requests exist
const Trainee = require("../models/Trainee"); // To verify if trainees exist
const mongoose = require("mongoose");
const Schedule = require("../models/Schedule");
const Request = require("../models/Request");

// const createEnrollment = async (req, res) => {
//   try {
//     const { schedule_id, request_id, trainees } = req.body;

//     // Check if schedule_id, request_id, and trainees are provided and are in correct format
//     if (
//       !schedule_id ||
//       !Array.isArray(request_id) ||
//       request_id.length === 0 ||
//       !Array.isArray(trainees) ||
//       trainees.length === 0
//     ) {
//       return res.status(400).json({
//         message:
//           "Invalid input: schedule_id, request_id, and trainees are required and should be arrays.",
//       });
//     }

//     // Check if the schedule exists
//     const schedule = await Schedule.findById(schedule_id);
//     if (!schedule) {
//       return res.status(404).json({ message: "Schedule not found" });
//     }

//     // Check if the requests exist
//     const requests = await Request.find({ _id: { $in: request_id } });
//     if (requests.length === 0) {
//       return res.status(404).json({ message: "Requests not found" });
//     }

//     // Check if all provided trainees are valid
//     const validTrainees = await Trainee.find({ _id: { $in: trainees } });
//     if (validTrainees.length !== trainees.length) {
//       return res.status(404).json({ message: "Some trainees are invalid" });
//     }

//     // Create new enrollment with default status and certificate_status
//     const newEnrollment = new Enrollment({
//       schedule_id,
//       request_id,
//       trainees,
//       status: "Enrolled", // Default status
//       certificate_status: "Not Issued", // Default certificate status
//     });

//     // Save the new enrollment
//     await newEnrollment.save();

//     // Update the enroll_status of related requests to "Enrolled"
//     await Request.updateMany(
//       { _id: { $in: request_id }, "details.trainee_id": { $in: trainees } },
//       { $set: { "details.$.enroll_status": "Enrolled" } }
//     );

//     res.status(201).json({
//       message: "Enrollment created and requests updated",
//       newEnrollment,
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// };

const createOrUpdateEnrollment = async (req, res) => {
  try {
    const { schedule_id, request_id, trainees } = req.body;

    // Validate input
    if (
      !schedule_id ||
      !Array.isArray(request_id) ||
      request_id.length === 0 ||
      !Array.isArray(trainees) ||
      trainees.length === 0
    ) {
      return res.status(400).json({
        message:
          "Invalid input: schedule_id, request_id, and trainees are required.",
      });
    }

    // Check if the schedule exists
    const schedule = await Schedule.findById(schedule_id);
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

    // Check if an enrollment exists for the given schedule
    let enrollment = await Enrollment.findOne({ schedule_id });

    if (enrollment) {
      // Update existing enrollment by appending new trainees
      const existingTrainees = new Set(enrollment.trainees.map(String)); // Avoid duplicates
      const newTrainees = trainees.filter(
        (trainee) => !existingTrainees.has(trainee)
      );

      if (newTrainees.length > 0) {
        enrollment.trainees.push(...newTrainees);
        enrollment.request_id.push(...request_id);
        await enrollment.save();

        // Update enroll_status for the new trainees
        await Request.updateMany(
          {
            _id: { $in: request_id },
            "details.trainee_id": { $in: newTrainees },
          },
          { $set: { "details.$.enroll_status": "Enrolled" } }
        );

        return res.status(200).json({
          message: "Enrollment updated successfully",
          enrollment,
        });
      } else {
        return res.status(400).json({ message: "No new trainees to enroll." });
      }
    } else {
      // Create a new enrollment if none exists
      enrollment = new Enrollment({
        schedule_id,
        request_id,
        trainees,
        status: "Enrolled",
        certificate_status: "Not Issued",
      });

      await enrollment.save();

      // Update enroll_status for the trainees
      await Request.updateMany(
        { _id: { $in: request_id }, "details.trainee_id": { $in: trainees } },
        { $set: { "details.$.enroll_status": "Enrolled" } }
      );

      return res.status(201).json({
        message: "Enrollment created successfully",
        enrollment,
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getEnrollmentsBySchedule = async (req, res) => {
  try {
    const { schedule_id } = req.params;

    // Find enrollments for the given schedule
    const enrollments = await Enrollment.find({ schedule_id })
      .populate("trainees", "full_name phone") // Populate trainee details (optional)
      .populate("request_id", "reference_number"); // Populate request details (optional)

    if (enrollments.length === 0) {
      return res
        .status(404)
        .json({ message: "No enrollments found for this schedule" });
    }

    res.status(200).json({ enrollments });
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
      .populate("trainees", "full_name phone")
      .populate("request_id", "reference_number");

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

    // Update the enrollment with the new data
    enrollment.request_id = request_id || enrollment.request_id;
    enrollment.trainees = trainees || enrollment.trainees;

    // Ensure the status remains "Enrolled" and certificate_status "Not Issued" unless provided
    enrollment.status = "Enrolled"; // Default status for updates
    enrollment.certificate_status = "Not Issued"; // Default certificate status for updates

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
    const enrollment = await Enrollment.findByIdAndDelete(enrollment_id);
    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found" });
    }

    res.status(200).json({ message: "Enrollment deleted", enrollment });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
// const getEligibleTraineesForEnrollment = async (req, res) => {
//   try {
//     const { schedule_id } = req.params;

//     // Find the schedule
//     const schedule = await Schedule.findById(schedule_id);
//     if (!schedule)
//       return res.status(404).json({ message: "Schedule not found" });

//     const { training_type, role_id } = schedule;

//     // Find matching requests
//     const matchingRequests = await Request.find({
//       "details.training_type": training_type,
//       "details.role_id": role_id,
//       "details.enroll_status": "Pending",
//     }).populate("details.trainee_id", "first_name last_name phone");

//     // Extract trainees from matching requests
//     const eligibleTrainees = matchingRequests.flatMap((request) =>
//       request.details
//         .filter(
//           (detail) =>
//             detail.training_type === training_type &&
//             detail.role_id.equals(role_id) &&
//             detail.enroll_status === "Pending"
//         )
//         .map((detail) => ({
//           trainee_id: detail.trainee_id._id,
//           full_name: `${detail.trainee_id.first_name} ${detail.trainee_id.last_name}`,
//           phone: detail.trainee_id.phone,
//           request_id: request._id,
//         }))
//     );

//     res.status(200).json(eligibleTrainees);
//   } catch (error) {
//     console.error("Error fetching eligible trainees:", error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// };

// const getEligibleTraineesForEnrollment = async (req, res) => {
//   try {
//     const { schedule_id } = req.params;

//     // Find the schedule
//     const schedule = await Schedule.findById(schedule_id);
//     if (!schedule) {
//       return res.status(404).json({ message: "Schedule not found" });
//     }

//     const { training_type, role_id } = schedule;

//     // Find matching requests
//     const matchingRequests = await Request.find({
//       "details.training_type": training_type,
//       "details.role_id": role_id,
//       "details.enroll_status": "Pending",
//     }).populate("details.trainee_id", "first_name last_name phone");

//     // Extract trainees from matching requests
//     const eligibleTrainees = matchingRequests.flatMap((request) =>
//       request.details
//         .filter(
//           (detail) =>
//             detail.training_type === training_type &&
//             detail.role_id.equals(role_id) &&
//             detail.enroll_status === "Pending"
//         )
//         .map((detail) => ({
//           trainee_id: detail.trainee_id._id,
//           full_name: `${detail.trainee_id.first_name} ${detail.trainee_id.last_name}`,
//           phone: detail.trainee_id.phone,
//           request_id: request._id, // Include the request ID
//         }))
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

    // Validate the schedule_id to ensure it's a valid ObjectId
    if (!mongoose.Types.ObjectId.isValid(schedule_id)) {
      return res.status(400).json({ message: "Invalid schedule ID format" });
    }

    // Find the schedule
    const schedule = await Schedule.findById(schedule_id);
    if (!schedule) {
      return res.status(404).json({ message: "Schedule not found" });
    }

    const { training_type, role_id } = schedule;

    // Find matching requests based on training_type, role_id, and enroll_status
    const matchingRequests = await Request.find({
      "details.training_type": training_type,
      "details.role_id": role_id,
      "details.enroll_status": "Pending",
    }).populate("details.trainee_id", "first_name last_name phone");

    // Extract trainees from matching requests
    const eligibleTrainees = matchingRequests.flatMap((request) =>
      request.details
        .filter(
          (detail) =>
            detail.training_type === training_type &&
            detail.role_id.equals(role_id) &&
            detail.enroll_status === "Pending"
        )
        .map((detail) => ({
          trainee_id: detail.trainee_id._id,
          full_name: `${detail.trainee_id.first_name} ${detail.trainee_id.last_name}`,
          phone: detail.trainee_id.phone,
          request_id: request._id, // Include the request ID in the result
        }))
    );

    // Return the eligible trainees in the response
    res.status(200).json(eligibleTrainees);
  } catch (error) {
    console.error("Error fetching eligible trainees:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// const getEnrolledTrainees = async (req, res) => {
//   try {
//     const { scheduleId } = req.params; // Extract scheduleId from route parameters

//     if (!scheduleId) {
//       return res.status(400).json({ message: "scheduleId is required." });
//     }

//     const enrolledTrainees = await Enrollment.find({ schedule_id: scheduleId })
//       .populate("trainees")
//       .populate("schedule_id");

//     if (!enrolledTrainees.length) {
//       return res.status(404).json({ message: "No enrolled trainees found." });
//     }

//     res.status(200).json(enrolledTrainees);
//   } catch (error) {
//     console.error("Error fetching enrolled trainees:", error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// };

const getEnrolledTrainees = async (req, res) => {
  try {
    const { scheduleId } = req.params; // Extract scheduleId from route parameters

    if (!scheduleId) {
      return res.status(400).json({ message: "scheduleId is required." });
    }

    // Find enrolled trainees for the given schedule
    const enrollments = await Enrollment.find({ schedule_id: scheduleId })
      .populate("trainees", "first_name last_name phone") // Populate the `trainees` field
      .populate("schedule_id"); // Populate the schedule details (if needed)

    if (!enrollments.length) {
      return res.status(404).json({ message: "No enrolled trainees found." });
    }

    // Map the enrolled trainees into the desired format
    const enrolledTrainees = enrollments.flatMap((enrollment) =>
      enrollment.trainees.map((trainee) => ({
        trainee_id: trainee._id,
        full_name: `${trainee.first_name.en} ${trainee.last_name.en}`, // Map full name
        phone: trainee.phone, // Include phone
        schedule_id: enrollment.schedule_id._id, // Include schedule ID
        status: enrollment.status, // Include the enrollment status
      }))
    );

    // Return the transformed list of enrolled trainees
    res.status(200).json(enrolledTrainees);
  } catch (error) {
    console.error("Error fetching enrolled trainees:", error);
    res.status(500).json({ message: "Internal server error" });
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

    // Remove trainees from Enrollment model
    const enrollmentResult = await Enrollment.updateOne(
      { schedule_id: scheduleId },
      { $pull: { trainees: { $in: traineeIds } } }
    );

    // Update enroll_status in Request model
    const requestResult = await Request.updateMany(
      {
        "details.trainee_id": { $in: traineeIds },
        "details.enroll_status": "Enrolled",
      },
      { $set: { "details.$.enroll_status": "Pending" } }
    );

    if (
      enrollmentResult.modifiedCount === 0 &&
      requestResult.modifiedCount === 0
    ) {
      return res
        .status(404)
        .json({ message: "No matching data found to update." });
    }

    res.status(200).json({ message: "Trainees unenrolled successfully." });
  } catch (error) {
    console.error("Error unenrolling trainees:", error);
    res.status(500).json({ message: "Server error." });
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
};
