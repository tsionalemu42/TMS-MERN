// routes/location.js
const express = require('express');
const router = express.Router();
const Location = require('../models/Location'); // Your Location model

// Create a location
router.post('/', async (req, res) => {
  const { locationName } = req.body;
  const newLocation = new Location({ locationName, blocks: [] });
  await newLocation.save();
  res.status(201).json(newLocation);
});

// Get all locations
router.get('/', async (req, res) => {
  const locations = await Location.find();
  res.json(locations);
});

// Update a location
router.put('/:id', async (req, res) => {
  const updatedLocation = await Location.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updatedLocation);
});

// Delete a location
router.delete('/:id', async (req, res) => {
  await Location.findByIdAndDelete(req.params.id);
  res.status(204).send();
});

module.exports = router;
