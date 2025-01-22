const TrainingCenter = require("../models/TrainingCenter"); // Adjust path as needed

// Create a new training center
exports.createTrainingCenter = async (req, res) => {
  try {
    const trainingCenter = new TrainingCenter(req.body);
    await trainingCenter.save();
    res.status(201).json(trainingCenter);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all training centers
exports.getTrainingCenters = async (req, res) => {
  try {
    const trainingCenters = await TrainingCenter.find();
    res.status(200).json(trainingCenters);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update a training center by ID
exports.updateTrainingCenter = async (req, res) => {
  try {
    const { id } = req.params;

    // Find the training center by ID
    const trainingCenter = await TrainingCenter.findById(id);
    if (!trainingCenter) {
      return res.status(404).json({ message: "Training center not found" });
    }

    // Update only the fields present in the request body
    Object.assign(trainingCenter, req.body);

    // Save the updated training center
    await trainingCenter.save();

    // Return the updated training center
    res.status(200).json(trainingCenter);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a training center by ID
exports.deleteTrainingCenter = async (req, res) => {
  try {
    const { id } = req.params;
    const trainingCenter = await TrainingCenter.findByIdAndDelete(id);
    if (!trainingCenter)
      return res.status(404).json({ message: "Training center not found" });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Building CRUD Operations
// controllers/TrainingCenterController.js
exports.addBuilding = async (req, res) => {
  try {
    const trainingCenterId = req.params.trainingCenterId;
    const buildingData = {
      buildingName: req.body.buildingName,
      floors: req.body.floors || [],
    };

    const trainingCenter = await TrainingCenter.findById(trainingCenterId);
    if (!trainingCenter)
      return res.status(404).json({ error: "Training Center not found." });

    trainingCenter.buildings.push(buildingData);
    await trainingCenter.save();

    res.status(201).json(trainingCenter);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.updateBuilding = async (req, res) => {
  try {
    const { trainingCenterId, buildingId } = req.params;
    const updates = req.body; // Extract updates from request body

    // Find the training center by ID
    const trainingCenter = await TrainingCenter.findById(trainingCenterId);
    if (!trainingCenter) {
      return res.status(404).json({ message: "Training center not found" });
    }

    // Find the index of the building to update
    const buildingIndex = trainingCenter.buildings.findIndex(
      (b) => b._id.toString() === buildingId
    );
    if (buildingIndex === -1) {
      return res.status(404).json({ message: "Building not found" });
    }

    // Update only the fields present in the request body
    if (updates.buildingName !== undefined) {
      trainingCenter.buildings[buildingIndex].buildingName =
        updates.buildingName;
    }
    // If you want to allow updating floors or other properties in the future, you can do that here

    await trainingCenter.save();

    // Return the updated building
    res.status(200).json(trainingCenter.buildings[buildingIndex]);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteBuilding = async (req, res) => {
  try {
    const { trainingCenterId, buildingId } = req.params;

    const trainingCenter = await TrainingCenter.findById(trainingCenterId);
    if (!trainingCenter)
      return res.status(404).json({ message: "Training center not found" });

    trainingCenter.buildings = trainingCenter.buildings.filter(
      (b) => b._id.toString() !== buildingId
    );
    await trainingCenter.save();
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Floor CRUD Operations
const mongoose = require("mongoose"); // Ensure mongoose is imported if not already

exports.addFloor = async (req, res) => {
  try {
    const { trainingCenterId, buildingId } = req.params; // Get IDs from params
    const { floorNumber, rooms } = req.body; // Extract floor data from request body

    // Validate the input
    if (!floorNumber) {
      return res.status(400).json({ message: "Floor number is required" });
    }

    // Find the training center by ID
    const trainingCenter = await TrainingCenter.findById(trainingCenterId);
    if (!trainingCenter) {
      return res.status(404).json({ message: "Training center not found" });
    }

    // Find the specific building within the training center
    const building = trainingCenter.buildings.id(buildingId);
    if (!building) {
      return res.status(404).json({ message: "Building not found" });
    }

    // Create a new floor object with a unique ID
    const newFloor = {
      _id: new mongoose.Types.ObjectId(), // Generate a new ObjectId for the floor
      floorNumber,
      rooms: rooms || [], // Default to an empty array if no rooms are provided
    };

    // Add the new floor to the building's floors
    building.floors.push(newFloor);
    await trainingCenter.save();

    // Return the newly added floor
    res.status(201).json(newFloor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateFloor = async (req, res) => {
  try {
    const { trainingCenterId, buildingId, floorId } = req.params;
    const updates = req.body; // Extract updates from request body

    // Find the training center by ID
    const trainingCenter = await TrainingCenter.findById(trainingCenterId);
    if (!trainingCenter)
      return res.status(404).json({ message: "Training center not found" });

    // Find the building by ID
    const building = trainingCenter.buildings.id(buildingId);
    if (!building)
      return res.status(404).json({ message: "Building not found" });

    // Find the index of the floor to update
    const floorIndex = building.floors.findIndex(
      (f) => f._id.toString() === floorId
    );
    if (floorIndex === -1)
      return res.status(404).json({ message: "Floor not found" });

    // Update only the fields present in the request body
    Object.assign(building.floors[floorIndex], updates);

    // Save the changes
    await trainingCenter.save();

    // Return the updated floor
    res.status(200).json(building.floors[floorIndex]);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteFloor = async (req, res) => {
  try {
    const { trainingCenterId, buildingId, floorId } = req.params;

    const trainingCenter = await TrainingCenter.findById(trainingCenterId);
    if (!trainingCenter)
      return res.status(404).json({ message: "Training center not found" });

    const building = trainingCenter.buildings.id(buildingId);
    if (!building)
      return res.status(404).json({ message: "Building not found" });

    building.floors = building.floors.filter(
      (f) => f._id.toString() !== floorId
    );
    await trainingCenter.save();
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Room CRUD Operations
exports.addRoom = async (req, res) => {
  try {
    const { trainingCenterId, buildingId, floorId } = req.params; // Extract IDs from params
    const { roomNumber, capacity, available } = req.body; // Extract room data from the request body

    // Find the training center by ID
    const trainingCenter = await TrainingCenter.findById(trainingCenterId);
    if (!trainingCenter) {
      return res.status(404).json({ message: "Training center not found" });
    }

    // Find the specific building within the training center
    const building = trainingCenter.buildings.id(buildingId);
    if (!building) {
      return res.status(404).json({ message: "Building not found" });
    }

    // Find the specific floor within the building
    const floor = building.floors.id(floorId);
    if (!floor) {
      return res.status(404).json({ message: "Floor not found" });
    }

    // Create a new room object
    const newRoom = {
      roomNumber,
      capacity,
      available: available !== undefined ? available : true, // Default to true if not provided
    };

    // Add the new room to the floor's rooms
    floor.rooms.push(newRoom);
    await trainingCenter.save();

    // Return the newly added room
    res.status(201).json(newRoom);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateRoom = async (req, res) => {
  try {
    const { trainingCenterId, buildingId, floorId, roomId } = req.params;
    const updates = req.body; // Extract updates from request body

    // Find the training center by ID
    const trainingCenter = await TrainingCenter.findById(trainingCenterId);
    if (!trainingCenter)
      return res.status(404).json({ message: "Training center not found" });

    // Find the building by ID
    const building = trainingCenter.buildings.id(buildingId);
    if (!building)
      return res.status(404).json({ message: "Building not found" });

    // Find the floor by ID
    const floor = building.floors.id(floorId);
    if (!floor) return res.status(404).json({ message: "Floor not found" });

    // Find the index of the room to update
    const roomIndex = floor.rooms.findIndex((r) => r._id.toString() === roomId);
    if (roomIndex === -1)
      return res.status(404).json({ message: "Room not found" });

    // Update only the fields present in the request body
    Object.assign(floor.rooms[roomIndex], updates);

    // Save the changes
    await trainingCenter.save();

    // Return the updated room
    res.status(200).json(floor.rooms[roomIndex]);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteRoom = async (req, res) => {
  try {
    const { trainingCenterId, buildingId, floorId, roomId } = req.params;

    const trainingCenter = await TrainingCenter.findById(trainingCenterId);
    if (!trainingCenter)
      return res.status(404).json({ message: "Training center not found" });

    const building = trainingCenter.buildings.id(buildingId);
    if (!building)
      return res.status(404).json({ message: "Building not found" });

    const floor = building.floors.id(floorId);
    if (!floor) return res.status(404).json({ message: "Floor not found" });

    floor.rooms = floor.rooms.filter((r) => r._id.toString() !== roomId);
    await trainingCenter.save();
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.countRooms = async (req, res) => {
  try {
    const result = await TrainingCenter.aggregate([
      { $unwind: "$buildings",},  // Deconstruct buildings array
      { $unwind: "$buildings.floors",},  // Deconstruct floors array within buildings
      { $unwind: "$buildings.floors.rooms" },  // Deconstruct rooms array
      { $group: { 
        _id: "$buildings.floors.rooms.available",  // Group by availability
        count: { $sum: 1 },  // Count the number of rooms in each group
        },},
      { $project: {
        _id: 0,  // Remove _id from the response
        available: {$cond: [{ $eq: ["$_id", true] }, "$count", 0] },
        unavailable: { $cond: [{ $eq:  ["$_id", false] }, "$count", 0] },
      }, },
  ]);

  // Combine the results into a single object
  const availableRooms = result.find(r => r.available > 0)?.available || 0;
  const unavailableRooms = result.find(r => r.unavailable > 0)?.unavailable || 0;

  // Send the response
    res.status(200).json({ 
      success: true,
      availableRooms,
      unavailableRooms,
   });
  }catch (error) {
    console.error('Error counting total rooms from training center controller:', error);
    res.status(500).json({
      success: false,
      message: 'An error occured while counting training rooms from training center controller.',
    error: error.message,
    });
  }
};