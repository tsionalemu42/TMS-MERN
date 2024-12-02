const Trainer = require('../models/Trainer');

// Create a new trainer
exports.createTrainer = async (req, res) => {
    try {
        const newTrainer = new Trainer(req.body);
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
        
        // Ensure module_id is an array
        if (!Array.isArray(req.body.module_id)) {
            req.body.module_id = [req.body.module_id];
        }

        const updatedTrainer = await Trainer.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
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
        const trainers = await Trainer.find();
        res.status(200).json(trainers);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching trainers', error: error.message });
    }
};

// Get a single trainer by ID
exports.getTrainerById = async (req, res) => {
    try {
        const { id } = req.params;
        const trainer = await Trainer.findById(id);
        if (!trainer) {
            return res.status(404).json({ message: 'Trainer not found' });
        }
        res.status(200).json(trainer);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching trainer', error: error.message });
    }
};

// Update a trainer
exports.updateTrainer = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedTrainer = await Trainer.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
        if (!updatedTrainer) {
            return res.status(404).json({ message: 'Trainer not found' });
        }
        res.status(200).json(updatedTrainer);
    } catch (error) {
        res.status(500).json({ message: 'Error updating trainer', error: error.message });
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
        res.status(200).json({ message: 'Trainer deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting trainer', error: error.message });
    }
};
