// controllers/OrganizationController.js
const Organization = require('../models/Organization');


exports.createOrganization = async (req, res) => {
  try {
    const { segment, org_name_eng } = req.body;

    // Check both organization name and segment in parallel
    const [existingOrg, existingSegment] = await Promise.all([
      Organization.findOne({ org_name_eng }),
      Organization.findOne({ segment }),
    ]);

    // Collect error messages
    const errors = {};
    if (existingOrg) {
      errors.org_name_eng = "Organization name is already taken. Please choose a unique name.";
    }
    if (existingSegment) {
      errors.segment = "Segment value already exists. Please enter a unique segment.";
    }

    // If there are errors, return them
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ errors });
    }

    // Create and save the new organization
    const organization = new Organization(req.body);
    await organization.save();

    res.status(201).json(organization); // Return the created organization
  } catch (error) {
    console.error("Error creating organization:", error);

    if (error.code === 11000) {
      // Handle MongoDB duplicate key error
      const field = Object.keys(error.keyValue)[0];
      return res.status(400).json({
        message: `${field.charAt(0).toUpperCase() + field.slice(1)} must be unique.`,
      });
    }

    // Handle other validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        message: messages.join(", "),
      });
    }

    // Handle unexpected errors
    res.status(500).json({
      message: "An unexpected error occurred while creating the organization.",
    });
  }
};



exports.getOrganizations = async (req, res) => {
  try {
    const organizations = await Organization.find();
    res.status(200).json(organizations);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get Organization by ID
exports.getOrganizationById = async (req, res) => {
  try {
    const organization = await Organization.findById(req.params.id);
    if (!organization) return res.status(404).json({ message: 'Organization not found' });
    res.status(200).json(organization);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


// Controller to handle both PUT and PATCH requests

 exports.updateOrganization = async (req, res) => {
  try {
    const { id } = req.params;
    const { segment, org_name_eng, focal_person } = req.body;

    // Check for existing organization name or segment conflicts
    const [existingOrg, existingSegment] = await Promise.all([
      Organization.findOne({ org_name_eng, _id: { $ne: id } }), // Exclude the current organization
      Organization.findOne({ segment, _id: { $ne: id } }),
    ]);

    const errors = {};
    if (existingOrg) {
      errors.org_name_eng = "Organization name is already taken. Please choose a unique name.";
    }
    if (existingSegment) {
      errors.segment = "Segment value already exists. Please enter a unique segment.";
    }

       if (Object.keys(errors).length > 0) {
      return res.status(400).json({ errors });
    }

    // Update the organization
    const updatedOrganization = await Organization.findByIdAndUpdate(id, req.body, {
      new: true,       // Return the updated document
      runValidators: true, // Ensure validation
    });

    if (!updatedOrganization) {
      return res.status(404).json({ message: "Organization not found" });
    }

    res.status(200).json(updatedOrganization);
  } catch (error) {
    console.error("Error updating organization:", error);
    res.status(500).json({ message: "Error updating organization", error: error.message });
  }
};

// Delete an Organization

exports.deleteOrganization = async (req, res) => {
  try {
    const organization = await Organization.findByIdAndDelete(req.params.id);
    if (!organization) {
      return res.status(404).json({ message: 'Organization not found' });}
      res.status(200).json({ message: 'orginization deleted' });
      //res.status(204).send();
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.totalOrganizations = async (req, res) => {
  try {
    count = await Organization.countDocuments();
    res.status(200).json({ count });
  }catch (error) {
    console.error('Error counting organizations from organization controller:', error);
    res.status(500).json({
      success: false,
      message: 'An error occured while counting organizations from organization controller.',
      error: error.message,
    });
  }
};


