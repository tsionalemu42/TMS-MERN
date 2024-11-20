const Enrollment = require("../models/Enrollment");
const Schedule = require("../models/Schedule"); // To verify if schedule exists
const Request = require("../models/Request"); // To verify if requests exist
const Trainee = require("../models/Trainee"); // To verify if trainees exist

// const createEnrollment = async (req, res) => {
//   try {
//     const { schedule_id, request_id, trainees } = req.body;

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

// READ: Get all enrollments for a schedule
const createEnrollment = async (req, res) => {
  try {
    const { schedule_id, request_id, trainees } = req.body;

    // Check if schedule_id, request_id, and trainees are provided and are in correct format
    if (
      !schedule_id ||
      !Array.isArray(request_id) ||
      request_id.length === 0 ||
      !Array.isArray(trainees) ||
      trainees.length === 0
    ) {
      return res.status(400).json({
        message:
          "Invalid input: schedule_id, request_id, and trainees are required and should be arrays.",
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

    // Create new enrollment with default status and certificate_status
    const newEnrollment = new Enrollment({
      schedule_id,
      request_id,
      trainees,
      status: "Enrolled", // Default status
      certificate_status: "Not Issued", // Default certificate status
    });

    // Save the new enrollment
    await newEnrollment.save();

    // Update the enroll_status of related requests to "Enrolled"
    await Request.updateMany(
      { _id: { $in: request_id }, "details.trainee_id": { $in: trainees } },
      { $set: { "details.$.enroll_status": "Enrolled" } }
    );

    res.status(201).json({
      message: "Enrollment created and requests updated",
      newEnrollment,
    });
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

const getEligibleTraineesForEnrollment = async (req, res) => {
  try {
    const { schedule_id } = req.params;

    // Find the schedule
    const schedule = await Schedule.findById(schedule_id);
    if (!schedule) {
      return res.status(404).json({ message: "Schedule not found" });
    }

    const { training_type, role_id } = schedule;

    // Find matching requests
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
          request_id: request._id, // Include the request ID
        }))
    );

    res.status(200).json(eligibleTrainees);
  } catch (error) {
    console.error("Error fetching eligible trainees:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  createEnrollment,
  getEnrollmentsBySchedule,
  getEnrollmentById,
  updateEnrollment,
  deleteEnrollment,
  getEligibleTraineesForEnrollment,
};
