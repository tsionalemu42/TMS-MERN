const Trainee = require("../models/Trainee"); // Assuming this is your Trainee model
const Organization = require("../models/Organization"); // Assuming this is your Organization model
const Schedule = require("../models/Schedule");
const Enrollment = require("../models/Enrollment");
const Request = require("../models/Request");
const mongoose = require("mongoose");

// Controller to create a new trainee
// const createTrainee = async (req, res) => {
//   const {
//     first_name,
//     middle_name,
//     last_name,
//     gender,
//     phone,
//     email,
//     national_id,
//   } = req.body;

//   try {
//     const newTrainee = new Trainee({
//       first_name,
//       middle_name,
//       last_name,
//       gender,
//       phone,
//       email,
//       national_id,
//       job_detail: [],
//     });

//     const savedTrainee = await newTrainee.save();
//     res.status(201).json(savedTrainee);
//   } catch (error) {
//     console.error("Error creating trainee:", error);
//     res.status(500).json({ message: "Failed to create trainee" });
//   }
// };

// const createTrainee = async (req, res) => {
//   const {
//     first_name_en,
//     first_name_am,
//     middle_name_en,
//     middle_name_am,
//     last_name_en,
//     last_name_am,
//     gender_en,
//     gender_am,
//     phone,
//     emp_id,
//     email,
//     national_id,
//     organization_id,
//     responsibility,
//     description,
//   } = req.body;

//   try {
//     // Validate required fields
//     if (!phone || !first_name_en || !middle_name_en || !last_name_en) {
//       return res.status(400).json({
//         message: "Phone, first name, middle name, and last name are required.",
//       });
//     }

//     // Check if a trainee with the same phone number already exists
//     const existingTrainee = await Trainee.findOne({ phone });
//     if (existingTrainee) {
//       return res.status(400).json({ message: "Phone number already exists." });
//     }

//     // Validate organization_id if it's required
//     if (!organization_id) {
//       return res.status(400).json({ message: "Organization ID is required." });
//     }

//     // Prepare the job_detail array with organization_id, responsibility, and description
//     const jobDetail = [
//       {
//         organization_id,
//         responsibility,
//         description,
//       },
//     ];

//     // Create a new trainee with the job detail and other personal info
//     const newTrainee = new Trainee({
//       first_name: {
//         en: first_name_en,
//         am: first_name_am,
//       },
//       middle_name: {
//         en: middle_name_en,
//         am: middle_name_am,
//       },
//       last_name: {
//         en: last_name_en,
//         am: last_name_am,
//       },
//       gender: {
//         en: gender_en,
//         am: gender_am,
//       },
//       phone,
//       emp_id,
//       email,
//       national_id,
//       job_detail: jobDetail, // Include the job_detail array
//     });

//     // Save the trainee to the database
//     const savedTrainee = await newTrainee.save();

//     // Return the created trainee in the response
//     res.status(201).json(savedTrainee);
//   } catch (error) {
//     console.error("Error creating trainee:", error);
//     res
//       .status(500)
//       .json({ message: "Failed to create trainee", error: error.message });
//   }
// };

// const createOrUpdateTrainee = async (req, res) => {
//   const {
//     first_name_en,
//     first_name_am,
//     middle_name_en,
//     middle_name_am,
//     last_name_en,
//     last_name_am,
//     gender_en,
//     gender_am,
//     phone,
//     emp_id,
//     email,
//     national_id,
//     organization_id,
//     responsibility,
//     description,
//   } = req.body;

//   try {
//     // Validate required fields
//     if (!phone || !organization_id) {
//       return res.status(400).json({
//         message:
//           "Phone, organization ID, and responsibility are required fields.",
//       });
//     }

//     // Check if a trainee with the same phone number already exists
//     let trainee = await Trainee.findOne({ phone });

//     if (!trainee) {
//       // If trainee doesn't exist, create a new trainee
//       if (!first_name_en || !middle_name_en || !last_name_en) {
//         return res.status(400).json({
//           message:
//             "First name, middle name, and last name are required for new trainees.",
//         });
//       }

//       // Prepare the job_detail array with organization_id, responsibility, and description
//       const jobDetail = [
//         {
//           organization_id,
//           responsibility,
//           description,
//         },
//       ];

//       // Create a new trainee with the job detail and other personal info
//       trainee = new Trainee({
//         first_name: {
//           en: first_name_en,
//           am: first_name_am,
//         },
//         middle_name: {
//           en: middle_name_en,
//           am: middle_name_am,
//         },
//         last_name: {
//           en: last_name_en,
//           am: last_name_am,
//         },
//         gender: {
//           en: gender_en,
//           am: gender_am,
//         },
//         phone,
//         emp_id,
//         email,
//         national_id,
//         job_detail: jobDetail,
//       });

//       // Save the new trainee to the database
//       const savedTrainee = await trainee.save();

//       return res.status(201).json({
//         message: "Trainee created successfully",
//         trainee: savedTrainee,
//       });
//     }

//     // If trainee exists, add responsibility to their job details
//     const newJobDetail = {
//       organization_id,
//       responsibility,
//       description,
//     };

//     trainee.job_detail.push(newJobDetail);
//     const updatedTrainee = await trainee.save();

//     res.status(200).json({
//       message: "Responsibility added successfully",
//       trainee: updatedTrainee,
//     });
//   } catch (error) {
//     console.error("Error in createOrUpdateTrainee:", error);
//     res.status(500).json({
//       message: "Failed to create or update trainee",
//       error: error.message,
//     });
//   }
// };

// Controller to get all trainees

// const createOrUpdateTrainee = async (req, res) => {
//   const {
//     first_name_en,
//     first_name_am,
//     middle_name_en,
//     middle_name_am,
//     last_name_en,
//     last_name_am,
//     gender_en,
//     gender_am,
//     phone,
//     emp_id,
//     email,
//     national_id,
//     organization_id,
//     responsibility,
//     description,
//   } = req.body;

//   try {
//     // Validate required fields
//     if (!phone || !organization_id || !responsibility) {
//       return res.status(400).json({
//         message:
//           "Phone, organization ID, and responsibility are required fields.",
//       });
//     }

//     // Check if a trainee with the same phone number already exists
//     let trainee = await Trainee.findOne({ phone });

//     if (!trainee) {
//       // If trainee doesn't exist, validate personal details for new trainee
//       if (!first_name_en || !middle_name_en || !last_name_en) {
//         return res.status(400).json({
//           message:
//             "First name, middle name, and last name are required for new trainees.",
//         });
//       }

//       // Prepare the job_detail array with organization_id, responsibility, and description
//       const jobDetail = [
//         {
//           organization_id,
//           responsibility,
//           description,
//         },
//       ];

//       // Create a new trainee with the job detail and other personal info
//       trainee = new Trainee({
//         first_name: {
//           en: first_name_en,
//           am: first_name_am,
//         },
//         middle_name: {
//           en: middle_name_en,
//           am: middle_name_am,
//         },
//         last_name: {
//           en: last_name_en,
//           am: last_name_am,
//         },
//         gender: {
//           en: gender_en,
//           am: gender_am,
//         },
//         phone,
//         emp_id,
//         email,
//         national_id,
//         job_detail: jobDetail,
//       });

//       // Save the new trainee to the database
//       const savedTrainee = await trainee.save();

//       return res.status(201).json({
//         message: "Trainee created successfully",
//         trainee: savedTrainee,
//       });
//     }

//     // If trainee exists, check for duplicate responsibility within the same organization
//     const isDuplicateResponsibility = trainee.job_detail.some(
//       (job) =>
//         job.organization_id.toString() === organization_id &&
//         job.responsibility === responsibility
//     );

//     if (isDuplicateResponsibility) {
//       return res.status(400).json({
//         message:
//           "The responsibility already exists for this trainee in the specified organization.",
//       });
//     }

//     // Add new responsibility to their job details
//     const newJobDetail = {
//       organization_id,
//       responsibility,
//       description,
//     };

//     trainee.job_detail.push(newJobDetail);
//     const updatedTrainee = await trainee.save();

//     res.status(200).json({
//       message: "Responsibility added successfully",
//       trainee: updatedTrainee,
//     });
//   } catch (error) {
//     console.error("Error in createOrUpdateTrainee:", error);
//     res.status(500).json({
//       message: "Failed to create or update trainee",
//       error: error.message,
//     });
//   }
// };

// const createOrUpdateTrainee = async (req, res) => {
//   const {
//     first_name_en,
//     first_name_am,
//     middle_name_en,
//     middle_name_am,
//     last_name_en,
//     last_name_am,
//     gender_en,
//     gender_am,
//     phone,
//     emp_id,
//     email,
//     national_id,
//     organization_id,
//     responsibility,
//     description,
//   } = req.body;

//   // Log the incoming request body to check for missing or incorrect data
//   console.log("Incoming Request Body:", req.body);

//   try {
//     // Validate required fields
//     if (!phone || !organization_id || !responsibility) {
//       return res.status(400).json({
//         message:
//           "Phone, organization ID, and responsibility are required fields.",
//       });
//     }

//     // Check if a trainee with the same phone number already exists
//     let trainee = await Trainee.findOne({ phone });

//     if (!trainee) {
//       // If trainee doesn't exist, validate additional required fields for new trainee
//       if (!first_name_en || !middle_name_en || !last_name_en) {
//         return res.status(400).json({
//           message:
//             "First name, middle name, and last name are required for new trainees.",
//         });
//       }

//       // Prepare the job_detail array with organization_id, responsibility, and description
//       const jobDetail = [
//         {
//           organization_id,
//           responsibility,
//           description,
//         },
//       ];

//       // Create a new trainee with the job detail and other personal info
//       trainee = new Trainee({
//         first_name: {
//           en: first_name_en,
//           am: first_name_am || "",
//         },
//         middle_name: {
//           en: middle_name_en,
//           am: middle_name_am || "",
//         },
//         last_name: {
//           en: last_name_en,
//           am: last_name_am || "",
//         },
//         gender: {
//           en: gender_en || "",
//           am: gender_am || "",
//         },
//         phone,
//         emp_id: emp_id || "",
//         email: email || "",
//         national_id: national_id || "",
//         job_detail: jobDetail,
//       });

//       // Save the new trainee to the database
//       const savedTrainee = await trainee.save();

//       return res.status(201).json({
//         message: "Trainee created successfully",
//         trainee: savedTrainee,
//       });
//     }

//     // If trainee exists, check for duplicate responsibility within the same organization
//     const isDuplicateResponsibility = trainee.job_detail.some(
//       (job) =>
//         job.organization_id.toString() === organization_id &&
//         job.responsibility === responsibility
//     );

//     if (isDuplicateResponsibility) {
//       return res.status(400).json({
//         message:
//           "The responsibility already exists for this trainee in the specified organization.",
//       });
//     }

//     // Add new responsibility to their job details
//     const newJobDetail = {
//       organization_id,
//       responsibility,
//       description,
//     };

//     trainee.job_detail.push(newJobDetail);
//     const updatedTrainee = await trainee.save();

//     res.status(200).json({
//       message: "Responsibility added successfully",
//       trainee: updatedTrainee,
//     });
//   } catch (error) {
//     console.error("Error in createOrUpdateTrainee:", error);
//     res.status(500).json({
//       message: "Failed to create or update trainee",
//       error: error.message,
//     });
//   }
// };

// controllers/traineeController.js

// Create a new trainee
const createTrainee = async (req, res) => {
  const {
    first_name_en,
    first_name_am,
    middle_name_en,
    middle_name_am,
    last_name_en,
    last_name_am,
    gender_en,
    gender_am,
    phone,
    emp_id,
    email,
    national_id,
    job_detail, // Array of job details (organization_id, responsibility, description)
  } = req.body;

  // Log incoming request body to check the data structure
  console.log("Incoming Request Body:", req.body);

  try {
    // Ensure job_detail is provided and correctly structured
    if (!Array.isArray(job_detail) || job_detail.length === 0) {
      return res.status(400).json({
        message: "Job details must be provided as a non-empty array.",
      });
    }

    // Create a new trainee
    const trainee = new Trainee({
      first_name: {
        en: first_name_en,
        am: first_name_am,
      },
      middle_name: {
        en: middle_name_en,
        am: middle_name_am,
      },
      last_name: {
        en: last_name_en,
        am: last_name_am,
      },
      gender: {
        en: gender_en,
        am: gender_am,
      },
      phone,
      emp_id,
      email,
      national_id,
      job_detail: job_detail.map((job) => ({
        organization_id: job.organization_id,
        responsibility: job.responsibility,
        description: job.description,
      })),
    });

    // Save trainee to database
    const savedTrainee = await trainee.save();

    // Return successful response with saved trainee data
    return res.status(201).json({
      message: "Trainee created successfully!",
      data: savedTrainee,
    });
  } catch (error) {
    // Log the error details
    console.error("Error occurred:", error);

    // Return error response with specific error message
    return res.status(500).json({
      message: "Failed to create trainee.",
      error: error.message,
    });
  }
};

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

//     // Fetch the trainee's enrollment data
//     const enrollments = await Enrollment.find({
//       "requests.trainees.trainee_id": trainee._id, // Check if trainee is in any of the enrollments
//     }).populate("requests.trainees.trainee_id"); // Populate the trainee data in the enrollment

//     // If the trainee has enrollments, they are considered "available"
//     const isAvailable = enrollments.length === 0;

//     // Respond with the trainee's details, availability status, and trainee_id
//     res.status(200).json({
//       message: "Trainee found successfully",
//       trainee: {
//         trainee_id: trainee._id, // Added trainee_id field
//         fullName,
//         phone: trainee.phone,
//         isAvailable, // Availability status
//         enrollments, // Include the enrollments
//       },
//     });
//   } catch (error) {
//     console.error("Error fetching trainee by phone number:", error);
//     res
//       .status(500)
//       .json({ message: "Failed to fetch trainee by phone number" });
//   }
// };

// Controller to get trainee history by phone number

const getTraineeByPhone = async (req, res) => {
  const { phone } = req.params;

  try {
    // Find the trainee by phone number
    const trainee = await Trainee.findOne({ phone });

    // If trainee is not found, respond with a specific status and message
    if (!trainee) {
      return res.status(200).json({
        message: "Trainee not found",
        trainee: null, // Explicitly set trainee to null
        isNew: true, // Flag indicating a new trainee
      });
    }

    // Get full name of the trainee with fallback for missing names
    const fullName = `${trainee.first_name?.en || "N/A"} ${
      trainee.middle_name?.en || "N/A"
    } ${trainee.last_name?.en || "N/A"}`.trim();

    // Fetch the trainee's enrollment data
    const enrollments = await Enrollment.find({
      "requests.trainees.trainee_id": trainee._id,
    }).populate("requests.trainees.trainee_id");

    // If the trainee has enrollments, they are considered "available"
    const isAvailable = enrollments.length === 0;

    // Respond with the trainee's details, availability status, and trainee_id
    res.status(200).json({
      message: "Trainee found successfully",
      trainee: {
        trainee_id: trainee._id,
        fullName,
        phone: trainee.phone,
        isAvailable,
        enrollments,
      },
      isNew: false, // Flag indicating the trainee exists
    });
  } catch (error) {
    console.error("Error fetching trainee by phone number:", error);
    res
      .status(500)
      .json({ message: "Failed to fetch trainee by phone number" });
  }
};

// const getTraineesBySchedule = async (req, res) => {
//   console.log(
//     "Request received at /phone/:phone/schedules with phone:",
//     req.params.phone
//   );
//   const { phone } = req.params;

//   try {
//     // Step 1: Find the trainee by phone number
//     const trainee = await Trainee.findOne({ phone });
//     if (!trainee) {
//       return res.status(404).json({ message: "Trainee not found" });
//     }

//     // Step 2: Find requests related to this trainee
//     const requests = await Request.find({
//       "details.trainee_id": trainee._id,
//     })
//       .populate({
//         path: "details.trainee_id", // Populate trainee details in the request details
//         model: "Trainee",
//         select: "first_name middle_name last_name phone email job_detail", // Fetch relevant trainee fields including job details
//       })
//       .populate({
//         path: "details.role_id", // Populate role_id with role_name from the Role model
//         model: "Role",
//         select: "role_name", // Only select role_name from Role model
//       });

//     if (!requests.length) {
//       return res
//         .status(404)
//         .json({ message: "No requests found for this trainee" });
//     }

//     // Step 3: Find enrollments related to the found requests
//     const enrollments = await Enrollment.find({
//       "requests.request_id": { $in: requests.map((req) => req._id) }, // Search within the nested requests array
//     })
//       .populate({
//         path: "requests.request_id", // Populate request_id to get request details
//         populate: {
//           path: "details.trainee_id", // Populate trainee_id from the details object of Request
//           model: "Trainee",
//           select: "first_name middle_name last_name phone email job_detail",
//         },
//       })
//       .populate({
//         path: "schedule_id", // Populate the schedule_id
//         populate: [
//           {
//             path: "role_id",
//             select: "role_name",
//           },
//           {
//             path: "trainer_id",
//             model: "Trainee",
//             select: "first_name middle_name last_name",
//           },
//         ],
//       });

//     console.log("Enrollments found for the trainee:", enrollments);

//     // Step 4: Format the response to include relevant enrollment and schedule details
//     const traineeHistory = enrollments.map((enrollment) => {
//       const relatedSchedule = enrollment.schedule_id; // Populated from the Schedule model
//       const relatedRole = relatedSchedule.role_id; // Populated role
//       const relatedTrainer = relatedSchedule.trainer_id; // Populated trainer
//       const traineeJobDetail = trainee.job_detail; // Trainee's job details

//       return {
//         enrollmentId: enrollment._id,
//         scheduleName: relatedSchedule.schedule_name,
//         trainingType: relatedSchedule.training_type,
//         startDate: relatedSchedule.start_date,
//         endDate: relatedSchedule.end_date,
//         scheduleStatus: relatedSchedule.schedule_status,
//         roleName: relatedRole?.role_name, // Include role name from the populated role
//         trainer: `${relatedTrainer?.first_name?.en} ${relatedTrainer?.middle_name?.en} ${relatedTrainer?.last_name?.en}`, // Full trainer name in English
//         trainee: {
//           firstName: trainee.first_name.en,
//           middleName: trainee.middle_name.en,
//           lastName: trainee.last_name.en,
//         }, // Return full trainee object with first, middle, and last names
//         status: enrollment.status,
//         certificateStatus: enrollment.certificate_status,
//         jobDetails: traineeJobDetail, // Include the job details from trainee
//       };
//     });

//     console.log(traineeHistory); // Debug the traineeHistory data

//     res.status(200).json({
//       message: "Trainee schedule history fetched successfully",
//       traineeHistory,
//     });
//   } catch (error) {
//     console.error(
//       "Error fetching trainee schedule history by phone number:",
//       error
//     );
//     res
//       .status(500)
//       .json({ message: "Failed to fetch trainee schedule history" });
//   }
// };

// const getTraineesBySchedule = async (req, res) => {
//   const { phone } = req.params;

//   console.log("Fetching schedule history for phone:", phone);

//   try {
//     // Remove spaces from the phone number but preserve the country code
//     const cleanedPhone = phone.replace(/\s+/g, ''); // Remove all spaces

//     // Ensure the phone number starts with the country code, e.g., +251
//     if (!cleanedPhone.startsWith("+251")) {
//       console.warn("Invalid country code or phone number:", cleanedPhone);
//       return res.status(400).json({
//         success: false,
//         message: "Invalid phone number format",
//       });
//     }

//     // Fetch trainee by phone number
//     const trainee = await Trainee.findOne({ phone: cleanedPhone });
//     if (!trainee) {
//       console.warn("Trainee not found for phone:", cleanedPhone);
//       return res.status(404).json({
//         success: false,
//         message: "Trainee not found",
//       });
//     }

//     console.log("Trainee found:", trainee._id);

//     // Fetch requests associated with the trainee
//     const requests = await Request.find({ "details.trainee_id": trainee._id })
//       .populate(
//         "details.trainee_id",
//         "first_name middle_name last_name phone email job_detail"
//       )
//       .populate("details.role_id", "role_name");

//     if (!requests.length) {
//       console.warn("No requests found for trainee:", trainee._id);
//       return res.status(404).json({
//         success: false,
//         message: "No requests found for this trainee",
//       });
//     }

//     console.log(`Found ${requests.length} requests`);

//     // Fetch enrollments related to the trainee's requests
//     const enrollments = await Enrollment.find({
//       "requests.request_id": { $in: requests.map((req) => req._id) },
//     })
//       .populate({
//         path: "requests.request_id",
//         populate: {
//           path: "details.trainee_id",
//           select: "first_name middle_name last_name phone email job_detail",
//         },
//       })
//       .populate({
//         path: "schedule_id",
//         populate: [
//           { path: "role_id", select: "role_name" },
//           { path: "trainer_id", select: "first_name middle_name last_name" },
//         ],
//       });

//     if (!enrollments.length) {
//       console.warn("No enrollments found for trainee:", trainee._id);
//       return res.status(404).json({
//         success: false,
//         message: "No enrollments found for this trainee",
//       });
//     }

//     console.log(`Found ${enrollments.length} enrollments`);

//     // Map enrollments to history
//     const traineeHistory = enrollments.map((enrollment) => {
//       const schedule = enrollment.schedule_id || {};
//       const role = schedule.role_id || {};
//       const trainer = schedule.trainer_id || {};
//       const jobDetails = trainee.job_detail || [];

//       return {
//         enrollmentId: enrollment._id,
//         scheduleName: schedule.schedule_name || "N/A",
//         trainingType: schedule.training_type || "N/A",
//         startDate: schedule.start_date,
//         endDate: schedule.end_date,
//         scheduleStatus: schedule.schedule_status || "N/A",
//         roleName: role.role_name || "N/A",
//         trainer: `${trainer.first_name || ""} ${trainer.middle_name || ""} ${
//           trainer.last_name || ""
//         }`.trim(),
//         trainee: {
//           firstName: trainee.first_name.en,
//           middleName: trainee.middle_name.en,
//           lastName: trainee.last_name.en,
//         },
//         status: enrollment.status || "N/A",
//         certificateStatus: enrollment.certificate_status || "N/A",
//         jobDetails: jobDetails.map((job) => ({
//           organization: job.organization?.name || "N/A",
//           responsibility: job.responsibility || "N/A",
//         })),
//       };
//     });

//     res.status(200).json({
//       success: true,
//       message: "Trainee schedule history fetched successfully",
//       traineeHistory,
//     });
//   } catch (error) {
//     console.error("Error fetching trainee schedule history:", error);
//     res.status(500).json({
//       success: false,
//       message: "An error occurred while fetching schedule history",
//     });
//   }
// };

const getTraineesBySchedule = async (req, res) => {
  const { phone } = req.params;

  console.log("Fetching schedule history for phone:", phone);

  try {
    // Remove spaces from the phone number but preserve the country code
    const cleanedPhone = phone.replace(/\s+/g, ""); // Remove all spaces

    // Ensure the phone number starts with the country code, e.g., +251
    const phoneRegex = /^\+251\d{9}$/; // Matches +251 followed by 9 digits
    if (!phoneRegex.test(cleanedPhone)) {
      console.warn("Invalid phone number format:", cleanedPhone);
      return res.status(400).json({
        success: false,
        message:
          "Invalid phone number format. Please use +251 followed by 9 digits.",
      });
    }

    // Fetch trainee by phone number
    const trainee = await Trainee.findOne({ phone: cleanedPhone });
    if (!trainee) {
      console.warn("Trainee not found for phone:", cleanedPhone);
      return res.status(404).json({
        success: false,
        message: "Trainee not found",
      });
    }

    console.log("Trainee found:", trainee._id);

    // Fetch requests associated with the trainee
    const requests = await Request.find({ "details.trainee_id": trainee._id })
      .populate(
        "details.trainee_id",
        "first_name middle_name last_name phone email job_detail"
      )
      .populate("details.role_id", "role_name");

    if (!requests.length) {
      console.warn("No requests found for trainee:", trainee._id);
      return res.status(404).json({
        success: false,
        message: "No requests found for this trainee",
      });
    }

    console.log(`Found ${requests.length} requests`);

    // Fetch enrollments related to the trainee's requests
    const enrollments = await Enrollment.find({
      "requests.request_id": { $in: requests.map((req) => req._id) },
    })
      .populate({
        path: "requests.request_id",
        populate: {
          path: "details.trainee_id",
          select: "first_name middle_name last_name phone email job_detail",
        },
      })
      .populate({
        path: "schedule_id",
        populate: [
          { path: "role_id", select: "role_name" },
          { path: "trainer_id", select: "first_name middle_name last_name" },
        ],
      });

    if (!enrollments.length) {
      console.warn("No enrollments found for trainee:", trainee._id);
      return res.status(404).json({
        success: false,
        message: "No enrollments found for this trainee",
      });
    }

    console.log(`Found ${enrollments.length} enrollments`);

    // Map enrollments to history
    const traineeHistory = enrollments.map((enrollment) => {
      const schedule = enrollment.schedule_id || {};
      const role = schedule.role_id || {};
      const trainer = schedule.trainer_id || {};
      const jobDetails = trainee.job_detail || [];

      return {
        enrollmentId: enrollment._id,
        scheduleName: schedule.schedule_name || "N/A",
        trainingType: schedule.training_type || "N/A",
        startDate: schedule.start_date,
        endDate: schedule.end_date,
        scheduleStatus: schedule.schedule_status || "N/A",
        roleName: role.role_name || "N/A",
        trainer: `${trainer.first_name || ""} ${trainer.middle_name || ""} ${
          trainer.last_name || ""
        }`.trim(),
        trainee: {
          firstName: trainee.first_name.en,
          middleName: trainee.middle_name.en,
          lastName: trainee.last_name.en,
        },
        status: enrollment.status || "N/A",
        certificateStatus: enrollment.certificate_status || "N/A",
        jobDetails: jobDetails.map((job) => ({
          organization: job.organization?.name || "N/A",
          responsibility: job.responsibility || "N/A",
        })),
      };
    });

    res.status(200).json({
      success: true,
      message: "Trainee schedule history fetched successfully",
      traineeHistory,
    });
  } catch (error) {
    console.error("Error fetching trainee schedule history:", error);
    res.status(500).json({
      success: false,
      message: "An error occurred while fetching schedule history",
    });
  }
};

const countTotalTrainees = async (req, res) => {
  try {
    count = await Trainee.countDocuments();
    res.status(200).json({ count });
  }catch (error) {
    console.error('Error counting trainees from trainee controller:', error);
    res.status(500).json({
      success: false,
      message: 'An error occured while counting trainees from trainee controller.',
      error: error.message,
    });
  }
};

const getTopOrganizations = async (req, res) => {
  try {
    const topOrganizations = await Trainee.aggregate([
    // Unwind the job_detail array to consider each job entry
    {$unwind: "$job_detail"},
    // Group by organization_id and count trainees
    {
      $group: {
        _id: "$job_detail.organization_id",
        totalTrainees: { $sum: 1 },
      },
    },
    // Sort by trainee count in descending order
    {$sort: { totalTrainees: -1 } },
    // Limit to top 10 organizations 
    { $limit: 10 },
    // Lookup organization details from the Organization collection
    {
      $lookup: {
        from: "organizations",
        localField: "_id",
        foreignField: "_id",
        as: "organization_details",
      },
    },
    // Project final results with organization name and count
    {
      $project: {
        _id: 0,
        organization: { $arrayElemAt: ["$organization_details.org_name_eng", 0] },
        totalTrainees: 1,
      },
    },
  ]);
  res.status(200).json({ 
    success: true, 
    title: "Top 10 Organizations by Trainee Count", 
    legend: "Registered Trainees",
    data: topOrganizations,
  });
  } catch (error) {
    console.error("Error fetching top organizations from trainee controller:", error);
    res.status(500).json({
      success: false,
      message: "An error occured while fetching top organizations",
      error: error.message,
    });
  }
};


// Route registration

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

//     // Respond with the trainee's details, availability status, and trainee_id
//     res.status(200).json({
//       message: "Trainee found successfully",
//       trainee: {
//         trainee_id: trainee._id, // Added trainee_id field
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

// Export controllers
module.exports = {
  createTrainee,
  //createOrUpdateTrainee,
  getAllTrainees,
  getTraineeById,
  updateTrainee,
  deleteTrainee,
  addResponsibilityToTrainee,
  updateResponsibility,
  deleteResponsibility,
  getTraineesBySchedule,
  getTraineeByPhone,

  countTotalTrainees,
  getTopOrganizations,
};
