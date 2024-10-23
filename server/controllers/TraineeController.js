const Trainee = require('../models/Trainee');

// Create a new trainee
exports.createTrainee = async (req, res) => {
    try {
        const newTrainee = new Trainee(req.body);
        await newTrainee.save();
        res.status(201).json(newTrainee);
    } catch (error) {
        res.status(500).json({ message: 'Error creating trainee', error: error.message });
    }
};

// Get all trainees
exports.getAllTrainees = async (req, res) => {
    try {
        const trainees = await Trainee.find();
        res.status(200).json(trainees);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching trainees', error: error.message });
    }
};

// Get a single trainee by ID
exports.getTraineeById = async (req, res) => {
    try {
        const { id } = req.params;
        const trainee = await Trainee.findById(id);
        if (!trainee) {
            return res.status(404).json({ message: 'Trainee not found' });
        }
        res.status(200).json(trainee);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching trainee', error: error.message });
    }
};

// // Update a trainee
// exports.updateTrainee = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const updatedTrainee = await Trainee.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
//         if (!updatedTrainee) {
//             return res.status(404).json({ message: 'Trainee not found' });
//         }
//         res.status(200).json(updatedTrainee);
//     } catch (error) {
//         res.status(500).json({ message: 'Error updating trainee', error: error.message });
//     }
// };

exports.updateTrainee = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedTrainee = await Trainee.findByIdAndUpdate(id, { $set: req.body }, { new: true, runValidators: true });
        if (!updatedTrainee) {
            return res.status(404).json({ message: 'Trainee not found' });
        }
        res.status(200).json(updatedTrainee);
    } catch (error) {
        res.status(500).json({ message: 'Error updating trainee', error: error.message });
    }
};

// Delete a trainee
exports.deleteTrainee = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedTrainee = await Trainee.findByIdAndDelete(id);
        if (!deletedTrainee) {
            return res.status(404).json({ message: 'Trainee not found' });
        }
        res.status(200).json({ message: 'Trainee deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting trainee', error: error.message });
    }
};
