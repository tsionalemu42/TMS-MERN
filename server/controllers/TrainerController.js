const Trainer = require('../models/Trainer');

// Create a new trainer
exports.createTrainer = async (req, res) => {
    try {
        const { first_name, middle_name, last_name, gender, phone, email, module_id } = req.body;

        // Validate required fields
        if (!first_name || !middle_name || !last_name || !gender || !phone || !email) {
            return res.status(400).json({ message: "All fields are required." });
        }

        // Check if trainer already exists (by email or phone)
        const existingTrainer = await Trainer.findOne({ $or: [{ email }, { phone }] });
        if (existingTrainer) {
            return res.status(400).json({ message: "Trainer with this email or phone already exists." });
        }

        const newTrainer = new Trainer({ first_name, middle_name, last_name, gender, phone, email, module_id });
        await newTrainer.save();
        res.status(201).json(newTrainer);
    } catch (error) {
        res.status(500).json({ message: 'Error creating trainer', error: error.message });
    }
};

// Update a trainer
exports.updateTrainer = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        // Ensure module_id is an array if it's provided
        if (updates.module_id && !Array.isArray(updates.module_id)) {
            updates.module_id = [updates.module_id];
        }

        const updatedTrainer = await Trainer.findByIdAndUpdate(id, updates, { new: true, runValidators: true });

        if (!updatedTrainer) {
            return res.status(404).json({ message: 'Trainer not found' });
        }
        res.status(200).json(updatedTrainer);
    } catch (error) {
        res.status(500).json({ message: 'Error updating trainer', error: error.message });
    }
};

// Get all trainers
exports.getAllTrainers = async (req, res) => {
    try {
        const trainers = await Trainer.find().populate('module_id', 'module_name');
        res.status(200).json(trainers);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching trainers', error: error.message });
    }
};

// Get a single trainer by ID
exports.getTrainerById = async (req, res) => {
    try {
        const { id } = req.params;
        const trainer = await Trainer.findById(id).populate('module_id', 'module_name');

        if (!trainer) {
            return res.status(404).json({ message: 'Trainer not found' });
        }
        res.status(200).json(trainer);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching trainer', error: error.message });
    }
};

// Delete a trainer
exports.deleteTrainer = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedTrainer = await Trainer.findByIdAndDelete(id);

        if (!deletedTrainer) {
            return res.status(404).json({ message: 'Trainer not found' });
        }
        res.status(200).json({ message: 'Trainer deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting trainer', error: error.message });
    }
};
