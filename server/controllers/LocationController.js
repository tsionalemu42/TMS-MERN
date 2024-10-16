const Location = require('../models/Location');

// Create a new location
exports.createLocation = async (req, res) => {
    try {
        const newLocation = new Location(req.body);
        await newLocation.save();
        res.status(201).json(newLocation);
    } catch (error) {
        res.status(500).json({ message: 'Error creating location', error: error.message });
    }
};

// Get all locations
exports.getAllLocations = async (req, res) => {
    try {
        const locations = await Location.find();
        res.status(200).json(locations);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching locations', error: error.message });
    }
};

// Get a single location by ID
exports.getLocationById = async (req, res) => {
    try {
        const { id } = req.params;
        const location = await Location.findById(id);
        if (!location) {
            return res.status(404).json({ message: 'Location not found' });
        }
        res.status(200).json(location);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching location', error: error.message });
    }
};

// Update a location
exports.updateLocation = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedLocation = await Location.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
        if (!updatedLocation) {
            return res.status(404).json({ message: 'Location not found' });
        }
        res.status(200).json(updatedLocation);
    } catch (error) {
        res.status(500).json({ message: 'Error updating location', error: error.message });
    }
};

// Delete a location
exports.deleteLocation = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedLocation = await Location.findByIdAndDelete(id);
        if (!deletedLocation) {
            return res.status(404).json({ message: 'Location not found' });
        }
        res.status(200).json({ message: 'Location deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting location', error: error.message });
    }
};
