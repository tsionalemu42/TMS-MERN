const Trainee = require("../models/Trainee"); // Assuming this is your Trainee model
const Organization = require("../models/Organization"); // Assuming this is your Organization model
const Schedule = require("../models/Schedule");
const Enrollment = require("../models/Enrollment");
const Request = require("../models/Request");
const mongoose = require("mongoose");

// Controller to create a new trainee
const createTrainee = async (req, res) => {
  const {
    first_name,
    middle_name,
    last_name,
    gender,
    phone,
    email,
    national_id,
  } = req.body;

  try {
    const newTrainee = new Trainee({
      first_name,
      middle_name,
      last_name,
      gender,
      phone,
      email,
      national_id,
      job_detail: [],
    });

    const savedTrainee = await newTrainee.save();
    res.status(201).json(savedTrainee);
  } catch (error) {
    console.error("Error creating trainee:", error);
    res.status(500).json({ message: "Failed to create trainee" });
  }
};

// Controller to get all trainees
const getAllTrainees = async (req, res) => {
  try {
    const trainees = await Trainee.find();
    res.status(200).json(trainees);
  } catch (error) {
    console.error("Error fetching trainees:", error);
    res.status(500).json({ message: "Failed to fetch trainees" });
  }
};

// Controller to get a single trainee by ID
const getTraineeById = async (req, res) => {
  const { traineeId } = req.params;

  try {
    const trainee = await Trainee.findById(traineeId);
    if (!trainee) {
      return res.status(404).json({ message: "Trainee not found" });
    }
    res.status(200).json(trainee);
  } catch (error) {
    console.error("Error fetching trainee:", error);
    res.status(500).json({ message: "Failed to fetch trainee" });
  }
};

// Controller to update trainee details (PATCH)
const updateTrainee = async (req, res) => {
  const { traineeId } = req.params;
  const {
    first_name,
    middle_name,
    last_name,
    gender,
    phone,
    email,
    national_id,
  } = req.body;

  try {
    const trainee = await Trainee.findById(traineeId);
    if (!trainee) {
      return res.status(404).json({ message: "Trainee not found" });
    }

    // Update trainee details
    trainee.first_name.en = first_name.en || trainee.first_name.en;
    trainee.first_name.am = first_name.am || trainee.first_name.am;
    trainee.middle_name.en = middle_name.en || trainee.middle_name.en;
    trainee.middle_name.am = middle_name.am || trainee.middle_name.am;
    trainee.last_name.en = last_name.en || trainee.last_name.en;
    trainee.last_name.am = last_name.am || trainee.last_name.am;
    trainee.gender.en = gender.en || trainee.gender.en;
    trainee.gender.am = gender.am || trainee.gender.am;
    trainee.phone = phone || trainee.phone;
    trainee.email = email || trainee.email;
    trainee.national_id = national_id || trainee.national_id;

    await trainee.save();
    res.status(200).json({ message: "Trainee updated successfully", trainee });
  } catch (error) {
    console.error("Error updating trainee:", error);
    res.status(500).json({ message: "Failed to update trainee" });
  }
};

// Controller to delete a trainee
const deleteTrainee = async (req, res) => {
  const { traineeId } = req.params;

  try {
    const trainee = await Trainee.findById(traineeId);
    if (!trainee) {
      return res.status(404).json({ message: "Trainee not found" });
    }

    await trainee.remove();
    res.status(200).json({ message: "Trainee deleted successfully" });
  } catch (error) {
    console.error("Error deleting trainee:", error);
    res.status(500).json({ message: "Failed to delete trainee" });
  }
};

// Controller to add responsibility to a trainee (POST)
const addResponsibilityToTrainee = async (req, res) => {
  // Extract traineeId from request params, and other fields from request body
  const { traineeId } = req.params;
  const { organization_id, responsibility, description } = req.body;

  try {
    // Find the trainee by traineeId
    const trainee = await Trainee.findById(traineeId);
    if (!trainee) {
      return res.status(404).json({ message: "Trainee not found" });
    }

    // Optionally, validate the organization ID
    const organization = await Organization.findById(organization_id);
    if (!organization) {
      return res.status(404).json({ message: "Organization not found" });
    }

    // Add responsibility to the trainee's job details
    const newJobDetail = {
      organization_id,
      responsibility,
      description,
    };

    trainee.job_detail.push(newJobDetail);
    await trainee.save();

    res
      .status(200)
      .json({ message: "Responsibility added successfully", trainee });
  } catch (error) {
    console.error("Error adding responsibility:", error);
    res.status(500).json({ message: "Failed to add responsibility" });
  }
};

// Controller to update responsibility details (PATCH)
const updateResponsibility = async (req, res) => {
  const { traineeId, jobDetailId, responsibility, description } = req.body;

  try {
    const trainee = await Trainee.findById(traineeId);
    if (!trainee) {
      return res.status(404).json({ message: "Trainee not found" });
    }

    // Find the specific job detail
    const jobDetail = trainee.job_detail.id(jobDetailId);
    if (!jobDetail) {
      return res.status(404).json({ message: "Job detail not found" });
    }

    // Update responsibility and description
    jobDetail.responsibility = responsibility || jobDetail.responsibility;
    jobDetail.description = description || jobDetail.description;

    await trainee.save();
    res
      .status(200)
      .json({ message: "Responsibility updated successfully", trainee });
  } catch (error) {
    console.error("Error updating responsibility:", error);
    res.status(500).json({ message: "Failed to update responsibility" });
  }
};

// Controller to delete a responsibility from a trainee
const deleteResponsibility = async (req, res) => {
  const { traineeId, jobDetailId } = req.params;

  try {
    const trainee = await Trainee.findById(traineeId);
    if (!trainee) {
      return res.status(404).json({ message: "Trainee not found" });
    }

    // Find and remove the responsibility by ID
    const jobDetail = trainee.job_detail.id(jobDetailId);
    if (!jobDetail) {
      return res.status(404).json({ message: "Responsibility not found" });
    }

    jobDetail.remove();
    await trainee.save();

    res
      .status(200)
      .json({ message: "Responsibility deleted successfully", trainee });
  } catch (error) {
    console.error("Error deleting responsibility:", error);
    res.status(500).json({ message: "Failed to delete responsibility" });
  }
};

// Controller to get trainee history by phone number
const getTraineesBySchedule = async (req, res) => {
  console.log(
    "Request received at /phone/:phone/schedules with phone:",
    req.params.phone
  );
  const { phone } = req.params;

  try {
    // Step 1: Find the trainee by phone number
    const trainee = await Trainee.findOne({ phone });
    if (!trainee) {
      return res.status(404).json({ message: "Trainee not found" });
    }

    // Step 2: Find requests related to this trainee
    const requests = await Request.find({
      "details.trainee_id": trainee._id,
    })
      .populate({
        path: "details.trainee_id", // Populate trainee details in the request details
        model: "Trainee",
        select: "first_name middle_name last_name phone email job_detail", // Fetch relevant trainee fields including job details
      })
      .populate({
        path: "details.role_id", // Populate role_id with role_name from the Role model
        model: "Role",
        select: "role_name", // Only select role_name from Role model
      });

    if (!requests.length) {
      return res
        .status(404)
        .json({ message: "No requests found for this trainee" });
    }

    // Step 3: Find enrollments related to the found requests
    const enrollments = await Enrollment.find({
      request_id: { $in: requests.map((req) => req._id) },
    }).populate({
      path: "schedule_id",
      populate: [
        {
          path: "role_id",
          select: "role_name", // Populate role name from the Role model
        },
        {
          path: "trainer_id",
          model: "Trainee",
          select: "first_name middle_name last_name", // Populate trainer's names
        },
      ],
    });

    if (!enrollments.length) {
      return res
        .status(404)
        .json({ message: "No enrollments found for this trainee" });
    }

    // Step 4: Format the response to include relevant enrollment and schedule details
    const traineeHistory = enrollments.map((enrollment) => {
      const relatedSchedule = enrollment.schedule_id; // Populated from the Schedule model
      const relatedRole = relatedSchedule.role_id; // Populated role
      const relatedTrainer = relatedSchedule.trainer_id; // Populated trainer
      const traineeJobDetail = trainee.job_detail; // Trainee's job details

      return {
        enrollmentId: enrollment._id,
        scheduleName: relatedSchedule.schedule_name,
        trainingType: relatedSchedule.training_type,
        startDate: relatedSchedule.start_date,
        endDate: relatedSchedule.end_date,
        scheduleStatus: relatedSchedule.schedule_status,
        roleName: relatedRole?.role_name, // Include role name from the populated role
        trainer: `${relatedTrainer?.first_name?.en} ${relatedTrainer?.middle_name?.en} ${relatedTrainer?.last_name?.en}`, // Full trainer name in English
        trainee: {
          firstName: trainee.first_name.en,
          middleName: trainee.middle_name.en,
          lastName: trainee.last_name.en,
        }, // Return full trainee object with first, middle, and last names
        status: enrollment.status,
        certificateStatus: enrollment.certificate_status,
        jobDetails: traineeJobDetail, // Include the job details from trainee
      };
    });

    console.log(traineeHistory); // Debug the traineeHistory data

    res.status(200).json({
      message: "Trainee schedule history fetched successfully",
      traineeHistory,
    });
  } catch (error) {
    console.error(
      "Error fetching trainee schedule history by phone number:",
      error
    );
    res
      .status(500)
      .json({ message: "Failed to fetch trainee schedule history" });
  }
};

// Controller to get trainee history by phone number
// const getTraineeByPhone = async (req, res) => {
//   const { phone } = req.params;

//   try {
//     // Find the trainee by phone number
//     const trainee = await Trainee.findOne({ phone });
//     if (!trainee) {
//       return res.status(404).json({ message: "Trainee not found" });
//     }

//     // Get full name of the trainee
//     const fullName = `${trainee.first_name.en} ${trainee.middle_name.en} ${trainee.last_name.en}`;

//     // Check if the trainee is enrolled in any courses
//     const enrollments = await Enrollment.find({
//       trainee_id: trainee._id,
//     });

//     // If the trainee has enrollments, they are considered "available"
//     const isAvailable = enrollments.length === 0;

//     // Respond with the trainee's details and availability status
//     res.status(200).json({
//       message: "Trainee found successfully",
//       trainee: {
//         fullName,
//         phone: trainee.phone,
//         isAvailable, // Availability status
//       },
//     });
//   } catch (error) {
//     console.error("Error fetching trainee by phone number:", error);
//     res
//       .status(500)
//       .json({ message: "Failed to fetch trainee by phone number" });
//   }
// };
const getTraineeByPhone = async (req, res) => {
  const { phone } = req.params;

  try {
    // Find the trainee by phone number
    const trainee = await Trainee.findOne({ phone });
    if (!trainee) {
      return res.status(404).json({ message: "Trainee not found" });
    }

    // Get full name of the trainee
    const fullName = `${trainee.first_name.en} ${trainee.middle_name.en} ${trainee.last_name.en}`;

    // Check if the trainee is enrolled in any courses
    const enrollments = await Enrollment.find({
      trainee_id: trainee._id,
    });

    // If the trainee has enrollments, they are considered "available"
    const isAvailable = enrollments.length === 0;

    // Respond with the trainee's details, availability status, and trainee_id
    res.status(200).json({
      message: "Trainee found successfully",
      trainee: {
        trainee_id: trainee._id, // Added trainee_id field
        fullName,
        phone: trainee.phone,
        isAvailable, // Availability status
      },
    });
  } catch (error) {
    console.error("Error fetching trainee by phone number:", error);
    res
      .status(500)
      .json({ message: "Failed to fetch trainee by phone number" });
  }
};

// Export controllers
module.exports = {
  createTrainee,
  getAllTrainees,
  getTraineeById,
  updateTrainee,
  deleteTrainee,
  addResponsibilityToTrainee,
  updateResponsibility,
  deleteResponsibility,
  getTraineesBySchedule,
  getTraineeByPhone,
};
