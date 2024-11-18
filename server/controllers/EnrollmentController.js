const Enrollment = require('../models/Enrollment');
const Request = require('../models/Request');
const Schedule = require('../models/Schedule');

// Get trainees eligible for a schedule
exports.getTraineesForSchedule = async (req, res) => {
  try {
    const { schedule_id } = req.params; // Schedule ID passed from front-end
    
    // Fetch the schedule to get the related training_type and role_id
    const schedule = await Schedule.findById(schedule_id);
    if (!schedule) {
      return res.status(404).json({ message: "Schedule not found" });
    }

    // Fetch all requests matching the criteria for this schedule
    const trainees = await Request.find({
      training_type: schedule.training_type, // Match training_type
      enroll_status: "Pending", // Only pending enrollments
      role_id: schedule.role_id, // Match role_id
    })
    .sort({ request_date: 1 }); // Sort by the oldest request_date

    res.status(200).json(trainees);
  } catch (error) {
    res.status(500).json({ message: "Error fetching trainees for schedule", error: error.message });
  }
};

// Create a new enrollment (enroll trainee in the schedule)
exports.createEnrollment = async (req, res) => {
  try {
    const { trainee_id, schedule_id } = req.body; // Trainee ID and Schedule ID from request body

    // Find the corresponding trainee request with pending enrollment
    const request = await Request.findOne({ trainee_id, schedule_id, enroll_status: "Pending" });
    if (!request) {
      return res.status(404).json({ message: "Enrollment not found or already enrolled" });
    }

    // Update the enrollment status of the request to "Enrolled"
    request.enroll_status = "Enrolled";
    await request.save();

    // Create the new enrollment record
    const newEnrollment = new Enrollment({
      trainee_id,
      schedule_id,
      enrollment_date: new Date(),
    });
    await newEnrollment.save();

    res.status(201).json(newEnrollment);
  } catch (error) {
    res.status(500).json({ message: "Error creating enrollment", error: error.message });
  }
};

// Get all enrollments
exports.getAllEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find();
    res.status(200).json(enrollments);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching enrollments', error: error.message });
  }
};

// Get a single enrollment by ID
exports.getEnrollmentById = async (req, res) => {
  try {
    const { id } = req.params;
    const enrollment = await Enrollment.findById(id);
    if (!enrollment) {
      return res.status(404).json({ message: 'Enrollment not found' });
    }
    res.status(200).json(enrollment);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching enrollment', error: error.message });
  }
};

// Update an enrollment
exports.updateEnrollment = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedEnrollment = await Enrollment.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!updatedEnrollment) {
      return res.status(404).json({ message: 'Enrollment not found' });
    }
    res.status(200).json(updatedEnrollment);
  } catch (error) {
    res.status(500).json({ message: 'Error updating enrollment', error: error.message });
  }
};

// Delete an enrollment
exports.deleteEnrollment = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedEnrollment = await Enrollment.findByIdAndDelete(id);
    if (!deletedEnrollment) {
      return res.status(404).json({ message: 'Enrollment not found' });
    }
    res.status(200).json({ message: 'Enrollment deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting enrollment', error: error.message });
  }
};
