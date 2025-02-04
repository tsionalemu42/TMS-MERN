const Module = require('../models/Module');

// Create a new module
exports.createModule = async (req, res) => {
    try {
        const newModule = new Module(req.body);
        await newModule.save();
        res.status(201).json(newModule);
    } catch (error) {
        res.status(500).json({ message: 'Error creating module', error: error.message });
    }
};

// Get all modules
exports.getAllModules = async (req, res) => {
    try {
        const modules = await Module.find();
        res.status(200).json(modules);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching modules', error: error.message });
    }
};

// Get a single module by ID
exports.getModuleById = async (req, res) => {
    try {
        const { id } = req.params;
        const module = await Module.findById(id);
        if (!module) {
            return res.status(404).json({ message: 'Module not found' });
        }
        res.status(200).json(module);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching module', error: error.message });
    }
};

// Update a module
// exports.updateModule = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const updatedModule = await Module.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
//         if (!updatedModule) {
//             return res.status(404).json({ message: 'Module not found' });
//         }
//         res.status(200).json(updatedModule);
//     } catch (error) {
//         res.status(500).json({ message: 'Error updating module', error: error.message });
//     }
// };

exports.updateModule = async (req, res) => {
    try {
        const { id } = req.params;

        // Use the findByIdAndUpdate method with 'runValidators' to ensure validation
        const updatedModule = await Module.findByIdAndUpdate(
            id,
            { $set: req.body }, // Use $set to only update the specified fields
            { new: true, runValidators: true }
        );

        if (!updatedModule) {
            return res.status(404).json({ message: 'Module not found' });
        }
        res.status(200).json(updatedModule);
    } catch (error) {
        res.status(500).json({ message: 'Error updating module', error: error.message });
    }
};

// Delete a module
exports.deleteModule = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedModule = await Module.findByIdAndDelete(id);
        if (!deletedModule) {
            return res.status(404).json({ message: 'Module not found' });
        }
        res.status(200).json({ message: 'Module deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting module', error: error.message });
    }
};

exports.countCourses = async (req, res) => {
    try {
      count = await Module.countDocuments();
      res.status(200).json({ count });
    }catch (error) {
      console.error('Error counting courses from module controller:', error);
      res.status(500).json({
        success: false,
        message: 'An error occured while counting courses from module controller.',
        error: error.message,
      });
    }
  };
  