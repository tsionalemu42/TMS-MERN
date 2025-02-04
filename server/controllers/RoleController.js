/*
const Role = require('../models/Role');

// Create a new role
exports.createRole = async (req, res) => {
    try {
        const newRole = new Role(req.body);
        await newRole.save();
        res.status(201).json(newRole);
    } catch (error) {
        res.status(500).json({ message: 'Error creating role', error: error.message });
    }
};

// Get all roles
exports.getAllRoles = async (req, res) => {
    try {
        const roles = await Role.find();
        res.status(200).json(roles);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching roles', error: error.message });
    }
};

// Get a single role by ID
exports.getRoleById = async (req, res) => {
    try {
        const { id } = req.params;
        const role = await Role.findById(id);
        if (!role) {
            return res.status(404).json({ message: 'Role not found' });
        }
        res.status(200).json(role);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching role', error: error.message });
    }
};

// Update a role
exports.updateRole = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedRole = await Role.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
        if (!updatedRole) {
            return res.status(404).json({ message: 'Role not found' });
        }
        res.status(200).json(updatedRole);
    } catch (error) {
        res.status(500).json({ message: 'Error updating role', error: error.message });
    }
};

// Delete a role
exports.deleteRole = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedRole = await Role.findByIdAndDelete(id);
        if (!deletedRole) {
            return res.status(404).json({ message: 'Role not found' });
        }
        res.status(200).json({ message: 'Role deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting role', error: error.message });
    }
};
*/

const Role = require('../models/Role');

// Create a new role
exports.createRole = async (req, res) => {
    try {
        const { role_name, module_ids } = req.body;

        // Ensure module_ids is an array; if not, split it into an array
        const modulesArray = Array.isArray(module_ids) ? module_ids : module_ids.split(',').map(id => id.trim());

        const newRole = new Role({
            role_name,
            module_ids: modulesArray,
        });

        await newRole.save();
        res.status(201).json(newRole);
    } catch (error) {
        console.error('Error creating role:', error);
        res.status(500).json({ message: 'Error creating role', error: error.message });
    }
};

// Get all roles
exports.getAllRoles = async (req, res) => {
    try {
        const roles = await Role.find();
        res.status(200).json(roles);
    } catch (error) {
        console.error('Error fetching roles:', error);
        res.status(500).json({ message: 'Error fetching roles', error: error.message });
    }
};

// Get a single role by ID
exports.getRoleById = async (req, res) => {
    try {
        const { id } = req.params;
        const role = await Role.findById(id);
        if (!role) {
            return res.status(404).json({ message: 'Role not found' });
        }
        res.status(200).json(role);
    } catch (error) {
        console.error('Error fetching role:', error);
        res.status(500).json({ message: 'Error fetching role', error: error.message });
    }
};

// Update a role
exports.updateRole = async (req, res) => {
    try {
        const { id } = req.params;

        // Destructure role_name and module_ids from the request body
        const { role_name, module_ids } = req.body;

        // Prepare module_ids for updating
        const modulesArray = Array.isArray(module_ids) ? module_ids : module_ids.split(',').map(id => id.trim());

        // Update the role with the new data
        const updatedRole = await Role.findByIdAndUpdate(
            id,
            { role_name, module_ids: modulesArray }, // Ensure modules are stored as an array
            { new: true, runValidators: true }
        );

        if (!updatedRole) {
            return res.status(404).json({ message: 'Role not found' });
        }
        res.status(200).json(updatedRole);
    } catch (error) {
        console.error('Error updating role:', error);
        res.status(500).json({ message: 'Error updating role', error: error.message });
    }
};

// Delete a role
exports.deleteRole = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedRole = await Role.findByIdAndDelete(id);
        if (!deletedRole) {
            return res.status(404).json({ message: 'Role not found' });
        }
        res.status(200).json({ message: 'Role deleted' });
    } catch (error) {
        console.error('Error deleting role:', error);
        res.status(500).json({ message: 'Error deleting role', error: error.message });
    }
};

exports.countTotalRoles = async (req, res) => {
    try {
      count = await Role.countDocuments();
      res.status(200).json({ count });
    }catch (error) {
      console.error('Error counting roles from role controller:', error);
      res.status(500).json({
        success: false,
        message: 'An error occured while counting roles from role controller.',
        error: error.message,
      });
    }
  };
  