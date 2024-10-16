// controllers/OrganizationController.js
const Organization = require('../models/Organization');

// Create an Organization
exports.createOrganization = async (req, res) => {
  try {
    const organization = new Organization(req.body);
    await organization.save();
    res.status(201).json(organization);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all Organizations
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

// Update an Organization
/*exports.updateOrganization = async (req, res) => {
  try {
    const organization = await Organization.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!organization) return res.status(404).json({ message: 'Organization not found' });
    res.status(200).json(organization);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};*/


// Controller to handle both PUT and PATCH requests
exports.updateOrganization = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // If it's a PUT request, replace the entire document
    if (req.method === 'PUT') {
      const updatedOrganization = await Organization.findByIdAndUpdate(id, updates, {
        new: true,       // Return the updated document
        overwrite: true, // Replace the entire document
        runValidators: true, // Ensure validation
      });

      if (!updatedOrganization) {
        return res.status(404).json({ message: 'Organization not found' });
      }

      return res.status(200).json(updatedOrganization);
    }

    // If it's a PATCH request, update only the specific fields
    const patchedOrganization = await Organization.findByIdAndUpdate(id, updates, {
      new: true,       // Return the updated document
      runValidators: true, // Ensure validation
    });

    if (!patchedOrganization) {
      return res.status(404).json({ message: 'Organization not found' });
    }

    res.status(200).json(patchedOrganization);
  } catch (error) {
    res.status(500).json({ message: 'Error updating organization', error: error.message });
  }
};


// Delete an Organization
exports.deleteOrganization = async (req, res) => {
  try {
    const organization = await Organization.findByIdAndDelete(req.params.id);
    if (!organization) return res.status(404).json({ message: 'Organization not found' });
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
