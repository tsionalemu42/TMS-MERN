const Location = require('../models/Location'); // Assuming the model is in the models directory

// Create a new Location
exports.createLocation = async (req, res) => {
  try {
    const newLocation = new Location(req.body);
    await newLocation.save();
    res.status(201).json(newLocation);
  } catch (error) {
    res.status(500).json({ message: "Error creating location", error });
  }
};

// Add a Block to a Location
exports.addBlock = async (req, res) => {
  try {
    const { locationId } = req.params;
    const block = req.body;
    const location = await Location.findById(locationId);

    if (!location) return res.status(404).json({ message: "Location not found" });

    location.blocks.push(block);
    await location.save();
    res.status(200).json(location);
  } catch (error) {
    res.status(500).json({ message: "Error adding block", error });
  }
};

// Add a Floor to a Block
exports.addFloor = async (req, res) => {
  try {
    const { locationId, blockNumber } = req.params;
    const floor = req.body;
    const location = await Location.findById(locationId);

    if (!location) return res.status(404).json({ message: "Location not found" });

    const block = location.blocks.find(b => b.blockNumber === parseInt(blockNumber));
    if (!block) return res.status(404).json({ message: "Block not found" });

    block.floors.push(floor);
    await location.save();
    res.status(200).json(location);
  } catch (error) {
    res.status(500).json({ message: "Error adding floor", error });
  }
};

// Add a Room to a Floor
exports.addRoom = async (req, res) => {
  try {
    const { locationId, blockNumber, floorNumber } = req.params;
    const room = req.body;
    const location = await Location.findById(locationId);

    if (!location) return res.status(404).json({ message: "Location not found" });

    const block = location.blocks.find(b => b.blockNumber === parseInt(blockNumber));
    if (!block) return res.status(404).json({ message: "Block not found" });

    const floor = block.floors.find(f => f.floorNumber === parseInt(floorNumber));
    if (!floor) return res.status(404).json({ message: "Floor not found" });

    floor.rooms.push(room);
    await location.save();
    res.status(200).json(location);
  } catch (error) {
    res.status(500).json({ message: "Error adding room", error });
  }
};

// Update Room details (capacity, availability, etc.)
exports.updateRoom = async (req, res) => {
  try {
    const { locationId, blockNumber, floorNumber, roomName } = req.params;
    const roomUpdates = req.body;
    const location = await Location.findById(locationId);

    if (!location) return res.status(404).json({ message: "Location not found" });

    const block = location.blocks.find(b => b.blockNumber === parseInt(blockNumber));
    if (!block) return res.status(404).json({ message: "Block not found" });

    const floor = block.floors.find(f => f.floorNumber === parseInt(floorNumber));
    if (!floor) return res.status(404).json({ message: "Floor not found" });

    const room = floor.rooms.find(r => r.roomName === roomName);
    if (!room) return res.status(404).json({ message: "Room not found" });

    // Update room fields
    Object.assign(room, roomUpdates);
    await location.save();
    res.status(200).json(location);
  } catch (error) {
    res.status(500).json({ message: "Error updating room", error });
  }
};

// Delete a Room from a Floor
exports.deleteRoom = async (req, res) => {
  try {
    const { locationId, blockNumber, floorNumber, roomName } = req.params;
    const location = await Location.findById(locationId);

    if (!location) return res.status(404).json({ message: "Location not found" });

    const block = location.blocks.find(b => b.blockNumber === parseInt(blockNumber));
    if (!block) return res.status(404).json({ message: "Block not found" });

    const floor = block.floors.find(f => f.floorNumber === parseInt(floorNumber));
    if (!floor) return res.status(404).json({ message: "Floor not found" });

    const roomIndex = floor.rooms.findIndex(r => r.roomName === roomName);
    if (roomIndex === -1) return res.status(404).json({ message: "Room not found" });

    // Remove room
    floor.rooms.splice(roomIndex, 1);
    await location.save();
    res.status(200).json({ message: "Room deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting room", error });
  }
};

// Get Location details
exports.getLocationDetails = async (req, res) => {
  try {
    const { locationId } = req.params;
    const location = await Location.findById(locationId);
    
    if (!location) return res.status(404).json({ message: "Location not found" });
    
    res.status(200).json(location);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving location details", error });
  }
};
