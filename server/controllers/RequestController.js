const Request = require("../models/Request");
const Trainee = require("../models/Trainee");
const Schedule = require("../models/Schedule");
const Enrollment = require("../models/Enrollment");
const mongoose = require("mongoose");
// CRUD for Request

// Create a new request
// const createRequest = async (req, res) => {
//   try {
//     const {
//       org_id,
//       request_date_ec,
//       request_date_gc,
//       reference_number,
//       details,
//     } = req.body;

//     if (!org_id || !request_date_gc || !reference_number || !details) {
//       return res
//         .status(400)
//         .json({ message: "Missing required fields", data: req.body });
//     }

//     if (!Array.isArray(details)) {
//       return res
//         .status(400)
//         .json({ message: "Details should be an array", data: req.body });
//     }

//     details.forEach((detail, index) => {
//       if (
//         !detail.trainee_id ||
//         !detail.role_id ||
//         !detail.training_type ||
//         !detail.enroll_status
//       ) {
//         return res.status(400).json({
//           message: `Missing required field in request detail at index ${index}`,
//           detail,
//         });
//       }
//     });

//     const newRequest = new Request({
//       org_id,
//       request_date_ec,
//       request_date_gc,
//       reference_number,
//       details,
//     });

//     const savedRequest = await newRequest.save();
//     res.status(201).json(savedRequest);
//   } catch (error) {
//     console.error("Error creating request:", error);
//     res
//       .status(400)
//       .json({ message: "Error creating request", error: error.message });
//   }
// };

const createRequest = async (req, res) => {
  try {
    const {
      org_id,
      request_date_ec,
      request_date_gc,
      reference_number,
      details,
    } = req.body;

    // Validate required fields
    if (!org_id || !request_date_gc || !reference_number || !details) {
      return res.status(400).json({ 
        message: "Missing required fields", 
        data: req.body 
      });
    }

    // Validate details structure
    if (!Array.isArray(details)) {
      return res.status(400).json({ 
        message: "Details should be an array", 
        data: req.body 
      });
    }

    // Check for unique org_id + reference_number combination
    const existingRequest = await Request.findOne({ org_id, reference_number });
    if (existingRequest) {
      return res.status(400).json({
        message: "Organization and Reference Number combination must be unique",
      });
    }

    // Validate details and check for duplicate trainee+role
    const seenPairs = new Set();
    for (const [index, detail] of details.entries()) {
      // Validate required fields in detail
      if (!detail.trainee_id || !detail.role_id || !detail.training_type || !detail.enroll_status) {
        return res.status(400).json({
          message: `Missing required fields in detail at index ${index}`,
          detail,
        });
      }

      // Check for duplicate trainee+role within request
      const pairKey = `${detail.trainee_id}_${detail.role_id}`;
      if (seenPairs.has(pairKey)) {
        return res.status(400).json({
          message: `Duplicate trainee (${detail.trainee_id}) and role (${detail.role_id}) combination`,
        });
      }
      seenPairs.add(pairKey);
    }

    // Create and save new request
    const newRequest = new Request({
      org_id,
      request_date_ec,
      request_date_gc,
      reference_number,
      details,
    });

    const savedRequest = await newRequest.save();
    res.status(201).json(savedRequest);

  } catch (error) {
    console.error("Error creating request:", error);
    res.status(500).json({ 
      message: "Error creating request", 
      error: error.message 
    });
  }
};

// Get all requests
const getAllRequests = async (req, res) => {
  try {
    const requests = await Request.find()
      .populate("org_id")
      .populate("details.trainee_id")
      .populate("details.role_id")
      .sort({ _id: -1 });
    res.status(200).json(requests);
  } catch (error) {
    res.status(500).json({ message: "Error fetching requests", error });
  }
};

// Get a single request by ID
const getRequestById = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id)
      .populate("org_id")
      .populate("details.trainee_id")
      .populate("details.role_id");
    if (!request) return res.status(404).json({ message: "Request not found" });
    res.status(200).json(request);
  } catch (error) {
    res.status(500).json({ message: "Error fetching request", error });
  }
};

// Partially update a request by ID
// const updateRequest = async (req, res) => {
//   try {
//     const { requestId } = req.params;
//     const {
//       org_id,
//       request_date_ec,
//       request_date_gc,
//       reference_number,
//       details,
//     } = req.body;

//     // Find the request by ID
//     const existingRequest = await Request.findById(requestId);
//     if (!existingRequest) {
//       return res.status(404).json({ message: "Request not found" });
//     }

//     // Update request fields
//     existingRequest.org_id = org_id || existingRequest.org_id;
//     existingRequest.request_date_ec =
//       request_date_ec || existingRequest.request_date_ec;
//     existingRequest.request_date_gc =
//       request_date_gc || existingRequest.request_date_gc;
//     existingRequest.reference_number =
//       reference_number || existingRequest.reference_number;

//     // Update request details
//     if (details && Array.isArray(details)) {
//       existingRequest.details = details;
//     }

//     // Save updated request
//     const updatedRequest = await existingRequest.save();
//     res.status(200).json(updatedRequest);
//   } catch (error) {
//     console.error("Error updating request:", error);
//     res.status(500).json({ message: "Internal Server Error" });
//   }
// };

const updateRequest = async (req, res) => {
  try {
    const { requestId } = req.params; // Ensure your route uses :requestId
    const {
      org_id,
      request_date_ec,
      request_date_gc,
      reference_number,
      details,
    } = req.body;

    // Find the request by ID
    const existingRequest = await Request.findById(requestId);
    if (!existingRequest) {
      return res.status(404).json({ message: "Request not found" });
    }

    // Update top-level fields (retain old values if new ones are not provided)
    existingRequest.org_id = org_id || existingRequest.org_id;
    existingRequest.request_date_ec =
      request_date_ec || existingRequest.request_date_ec;
    existingRequest.request_date_gc =
      request_date_gc || existingRequest.request_date_gc;
    existingRequest.reference_number =
      reference_number || existingRequest.reference_number;

    // Update details array if provided (this replaces the entire array)
    if (details && Array.isArray(details)) {
      existingRequest.details = details;
    }

    const updatedRequest = await existingRequest.save();
    res.status(200).json(updatedRequest);
  } catch (error) {
    console.error("Error updating request:", error);
    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
};

const deleteRequest = async (req, res) => {
  try {
    // Validate that the provided id is a valid ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid request ID" });
    }

    // Create a new ObjectId instance using the new keyword
    const requestId = new mongoose.Types.ObjectId(req.params.id);

    // Check if the request is linked to any enrollment
    const linkedEnrollment = await Enrollment.findOne({
      "requests.request_id": requestId,
    });

    if (linkedEnrollment) {
      return res.status(400).json({
        message: "Cannot delete request, it is linked to an enrollment.",
      });
    }

    // Proceed with deletion if no linked enrollment is found
    const deletedRequest = await Request.findByIdAndDelete(requestId);
    if (!deletedRequest) {
      return res.status(404).json({ message: "Request not found" });
    }

    res.status(200).json({ message: "Request deleted successfully" });
  } catch (error) {
    console.error("Error deleting request:", error);
    res.status(500).json({
      message: "Error deleting request",
      error: error.message || error,
    });
  }
};

// CRUD for Request Details (Individual requestDetailSchema)

// Add a request detail to an existing request
const addRequestDetail = async (req, res) => {
  try {
    const { id } = req.params;
    const request = await Request.findById(id);
    if (!request) return res.status(404).json({ message: "Request not found" });

    request.details.push(req.body); // req.body should contain trainee_id, role_id, training_type, enroll_status
    await request.save();

    res.status(201).json(request);
  } catch (error) {
    res.status(400).json({ message: "Error adding request detail", error });
  }
};

// Partially update a specific request detail in an existing request
const updateRequestDetail = async (req, res) => {
  try {
    const { id, detailId } = req.params;
    const request = await Request.findById(id);
    if (!request) return res.status(404).json({ message: "Request not found" });

    const detail = request.details.id(detailId);
    if (!detail)
      return res.status(404).json({ message: "Request detail not found" });

    detail.set(req.body); // req.body should contain updated fields for the detail
    await request.save();

    res.status(200).json(request);
  } catch (error) {
    res.status(400).json({ message: "Error updating request detail", error });
  }
};

// Delete a specific request detail from an existing request
const deleteRequestDetail = async (req, res) => {
  try {
    const { id, detailId } = req.params;
    const request = await Request.findById(id);
    if (!request) return res.status(404).json({ message: "Request not found" });

    const detail = request.details.id(detailId);
    if (!detail)
      return res.status(404).json({ message: "Request detail not found" });

    detail.remove();
    await request.save();

    res.status(200).json({ message: "Request detail deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting request detail", error });
  }
};

// Controller function to filter trainees based on the scheduleId
const getFilteredTrainees1 = async (req, res) => {
  try {
    const { scheduleId } = req.query;

    // Validate scheduleId
    if (!scheduleId || !mongoose.Types.ObjectId.isValid(scheduleId)) {
      return res
        .status(400)
        .json({ message: "Invalid or missing scheduleId." });
    }

    // Fetch schedule details
    const schedule = await Schedule.findById(scheduleId);
    if (!schedule) {
      return res.status(404).json({ message: "Schedule not found." });
    }

    // Fetch requests matching schedule criteria
    const requests = await Request.find({
      "details.training_type": schedule.training_type,
      "details.enroll_status": "Pending",
      "details.role_id": schedule.role_id, // Match role_id directly with the schedule
    }).populate("details.trainee_id", "first_name middle_name last_name phone");

    // Extract eligible trainees
    const trainees = requests.flatMap(
      (request) =>
        request.details
          .filter(
            (detail) =>
              detail.enroll_status === "Pending" &&
              detail.role_id.toString() === schedule.role_id.toString() &&
              detail.training_type.toString() ===
                schedule.training_type.toString()
          )
          .map((detail) => {
            const trainee = detail.trainee_id;
            if (!trainee) return null; // Skip if trainee is null or not populated
            return {
              _id: trainee._id,
              full_name: `${trainee.first_name?.en || ""} 
                        ${trainee.middle_name?.en || ""} 
                        ${trainee.last_name?.en || ""}`.trim(),
              phone: trainee.phone || "N/A",
              enroll_status: detail.enroll_status,
            };
          })
          .filter(Boolean) // Remove any null entries
    );

    // Respond with trainee data
    res.status(200).json(trainees);
  } catch (error) {
    console.error("Error fetching filtered trainees:", error);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

const getFilteredRequests = async (req, res) => {
  const { training_type, role_id, enroll_status } = req.query;

  // Ensure that role_id is converted to ObjectId
  let roleObjectId;
  try {
    roleObjectId = mongoose.Types.ObjectId(role_id);
  } catch (error) {
    return res.status(400).json({ message: "Invalid role_id format" });
  }

  try {
    const requests = await Request.find({
      "details.training_type": training_type,
      "details.role_id": roleObjectId, // Use the converted ObjectId here
      "details.enroll_status": enroll_status,
    });

    if (!requests.length) {
      return res.status(404).json({ message: "No matching requests found." });
    }
    res.json(requests);
  } catch (error) {
    console.error("Error fetching filtered requests:", error);
    res.status(500).json({ message: "Error fetching request", error });
  }
};

const countPendedTrainees = async (req, res) => {
  try {
    const count = await Request.countDocuments({
      "details.enroll_status": "Pending",
    });
    res.status(200).json({ count });
  } catch (error) {
    console.error(
      "Error counting pended trainees from request controller:",
      error
    );
    res.status(500).json({
      success: false,
      message:
        "An error occured while counting pended trainees from request controller.",
      error: error.message,
    });
  }
};

module.exports = {
  createRequest,
  getAllRequests,
  getRequestById,
  updateRequest,
  deleteRequest,
  addRequestDetail,
  updateRequestDetail,
  deleteRequestDetail,
  getFilteredRequests,
  countPendedTrainees,
};
