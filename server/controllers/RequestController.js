const Request = require("../models/Request");
const Trainee = require("../models/Trainee"); // Assuming you have the Trainee model
const Schedule = require("../models/Schedule");

// CRUD for Request

// Create a new request
const createRequest = async (req, res) => {
  try {
    const { org_id, request_date, reference_number, details } = req.body;

    if (!org_id || !request_date || !reference_number || !details) {
      return res
        .status(400)
        .json({ message: "Missing required fields", data: req.body });
    }

    if (!Array.isArray(details)) {
      return res
        .status(400)
        .json({ message: "Details should be an array", data: req.body });
    }

    details.forEach((detail, index) => {
      if (
        !detail.trainee_id ||
        !detail.role_id ||
        !detail.training_type ||
        !detail.enroll_status
      ) {
        return res.status(400).json({
          message: `Missing required field in request detail at index ${index}`,
          detail,
        });
      }
    });

    const newRequest = new Request({
      org_id,
      request_date,
      reference_number,
      details,
    });

    const savedRequest = await newRequest.save();
    res.status(201).json(savedRequest);
  } catch (error) {
    console.error("Error creating request:", error);
    res
      .status(400)
      .json({ message: "Error creating request", error: error.message });
  }
};

// Get all requests
const getAllRequests = async (req, res) => {
  try {
    const requests = await Request.find()
      .populate("org_id")
      .populate("details.trainee_id")
      .populate("details.role_id");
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
const updateRequest = async (req, res) => {
  try {
    const updatedRequest = await Request.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!updatedRequest)
      return res.status(404).json({ message: "Request not found" });
    res.status(200).json(updatedRequest);
  } catch (error) {
    res.status(400).json({ message: "Error updating request", error });
  }
};

// Delete a request by ID
const deleteRequest = async (req, res) => {
  try {
    const deletedRequest = await Request.findByIdAndDelete(req.params.id);
    if (!deletedRequest)
      return res.status(404).json({ message: "Request not found" });
    res.status(200).json({ message: "Request deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting request", error });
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
const getFilteredTrainees = async (req, res) => {
  try {
    // Extract `scheduleId` from query parameters
    const { scheduleId } = req.query;

    // Validate scheduleId presence
    if (!scheduleId) {
      return res
        .status(400)
        .json({ message: "scheduleId query parameter is required." });
    }

    // Fetch the schedule details
    const schedule = await Schedule.findById(scheduleId);
    if (!schedule) {
      return res.status(404).json({ message: "Schedule not found." });
    }

    // Filter requests based on schedule criteria
    const requests = await Request.find({
      "details.training_type": schedule.training_type,
      "details.enroll_status": "Pending",
      "details.role_id": { $in: schedule.roles }, // Assuming schedule.roles is an array of role IDs
    }).populate("details.trainee_id", "first_name last_name phone"); // Populate trainee details

    // Prepare a list of eligible trainees from filtered requests
    const trainees = requests.flatMap((request) =>
      request.details
        .filter((detail) => detail.enroll_status === "Pending")
        .map((detail) => ({
          _id: detail.trainee_id?._id, // Use optional chaining to avoid errors
          first_name: detail.trainee_id?.first_name,
          last_name: detail.trainee_id?.last_name,
          phone: detail.trainee_id?.phone,
          enroll_status: detail.enroll_status,
        }))
    );

    // Respond with the list of trainees
    res.json(trainees);
  } catch (error) {
    console.error("Error fetching filtered trainees:", error);
    res.status(500).json({ message: "Server error." });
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
  getFilteredTrainees,
};
