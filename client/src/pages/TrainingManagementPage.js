import React, { useState, useEffect } from "react";
import { FaEdit, FaTrash } from "react-icons/fa"; // Import icons
import { Tabs, Tab, Modal, Button } from "react-bootstrap";  // Add Modal and Button components for Edit
import AddTrainingCenter from "../components/TrainingCenter/AddTrainingCenter";
import TrainingCenterList from "../components/TrainingCenter/TrainingCenterList";
import AddBuilding from "../components/Building/AddBuilding";
import BuildingList from "../components/Building/BuildingList";
import AddFloor from "../components/Floor/AddFloor";
import FloorList from "../components/Floor/FloorList";
import AddRoom from "../components/Room/AddRoom";
import RoomList from "../components/Room/RoomList";

const TrainingManagementPage = () => {
  const [trainingCenters, setTrainingCenters] = useState([]);
  const [selectedTrainingCenter, setSelectedTrainingCenter] = useState(null);
  const [buildings, setBuildings] = useState([]);
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  const [selectedFloor, setSelectedFloor] = useState(null);
  
  // New state to manage the edit form
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingBuilding, setEditingBuilding] = useState(null);
  const [newBuildingName, setNewBuildingName] = useState("");

  useEffect(() => {
    const fetchTrainingCenters = async () => {
      const response = await fetch("/api/trainingCenters");
      const data = await response.json();
      setTrainingCenters(data);
    };
    fetchTrainingCenters();
  }, []);

  useEffect(() => {
    if (selectedTrainingCenter) {
      setBuildings(selectedTrainingCenter.buildings || []);
    }
  }, [selectedTrainingCenter]);

  const handleEditBuilding = (building) => {
    // Set the building to edit
    setEditingBuilding(building);
    setNewBuildingName(building.buildingName);
    setShowEditModal(true);  // Open modal for editing
  };

  const handleSaveEdit = async () => {
    try {
      const updatedBuilding = { ...editingBuilding, buildingName: newBuildingName };

      const response = await fetch(`/api/trainingCenters/${selectedTrainingCenter._id}/buildings/${editingBuilding._id}`, {
        method: "PUT",  // Using PUT method to update the building
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedBuilding),
      });

      if (!response.ok) {
        throw new Error("Failed to update building");
      }

      // Update the building in the state
      setBuildings((prevBuildings) => prevBuildings.map((building) => 
        building._id === editingBuilding._id ? updatedBuilding : building
      ));

      alert("Building updated successfully!");
      setShowEditModal(false);  // Close the modal after saving
    } catch (error) {
      console.error("Error updating building:", error);
      alert("Error updating building. Please try again.");
    }
  };

  const handleDelete = async (item, type) => {
    const confirmDelete = window.confirm(`Are you sure you want to delete the ${type} "${item.name || item.buildingName || item.floorNumber}"?`);
    if (confirmDelete) {
      try {
        let url = "";
        let deleteMethod = "";
        if (type === "trainingCenter") {
          url = `/api/trainingCenters/${item._id}`;
          deleteMethod = "trainingCenters";
        } else if (type === "building") {
          url = `/api/trainingCenters/${selectedTrainingCenter._id}/buildings/${item._id}`;
          deleteMethod = "buildings";
        } else if (type === "floor") {
          url = `/api/trainingCenters/${selectedTrainingCenter._id}/buildings/${selectedBuilding._id}/floors/${item._id}`;
          deleteMethod = "floors";
        } else if (type === "room") {
          url = `/api/trainingCenters/${selectedTrainingCenter._id}/buildings/${selectedBuilding._id}/floors/${selectedFloor._id}/rooms/${item._id}`;
          deleteMethod = "rooms";
        }

        const response = await fetch(url, {
          method: "DELETE",
        });

        if (!response.ok) {
          throw new Error(`Failed to delete ${type}`);
        }

        // Refresh the state based on which entity was deleted
        if (deleteMethod === "trainingCenters") {
          setTrainingCenters((prev) => prev.filter((center) => center._id !== item._id));
        } else if (deleteMethod === "buildings") {
          setBuildings((prev) => prev.filter((building) => building._id !== item._id));
        } else if (deleteMethod === "floors") {
          setSelectedBuilding((prevBuilding) => ({
            ...prevBuilding,
            floors: prevBuilding.floors.filter((floor) => floor._id !== item._id),
          }));
        } else if (deleteMethod === "rooms") {
          setSelectedFloor((prevFloor) => ({
            ...prevFloor,
            rooms: prevFloor.rooms.filter((room) => room._id !== item._id),
          }));
        }

        alert(`${type.charAt(0).toUpperCase() + type.slice(1)} has been deleted successfully.`);
      } catch (error) {
        console.error("Error deleting item:", error);
        alert(`Error deleting ${type}, please try again.`);
      }
    }
  };

  const handleEditFloor = (floor) => {
    // Logic for editing floor can be added here
    console.log("Edit floor:", floor);
  };

  const handleEditRoom = (room) => {
    // Logic for editing room can be added here
    console.log("Edit room:", room);
  };

  return (
    <div className="training-management-container">
      <h4 className="text-center mb-4">Training Center Management</h4>
      <Tabs defaultActiveKey="trainingCenters" id="training-management-tabs" className="mb-3">
        {/* Tab for Training Centers */}
        <Tab eventKey="trainingCenters" title="Training Centers">
          <AddTrainingCenter setTrainingCenters={setTrainingCenters} />
          <TrainingCenterList
            trainingCenters={trainingCenters}
            setSelectedTrainingCenter={setSelectedTrainingCenter}
            onEditClick={handleEditBuilding}  // Pass edit handler
            onDeleteClick={(item) => handleDelete(item, "trainingCenter")}  // Pass delete handler
          />
        </Tab>

        {/* Tab for Buildings */}
        {selectedTrainingCenter && (
          <Tab eventKey="buildings" title="Buildings">
            <b>Buildings in {selectedTrainingCenter.locationName}</b>
            <AddBuilding
              trainingCenterId={selectedTrainingCenter._id}
              setBuildings={setBuildings}
            />
            <BuildingList
              buildingData={buildings}
              setSelectedBuilding={setSelectedBuilding}
              onEditClick={handleEditBuilding}  // Pass edit handler
              onDeleteClick={(item) => handleDelete(item, "building")}  // Pass delete handler
              trainingCenterId={selectedTrainingCenter._id}
            />
          </Tab>
        )}

        {/* Tab for Floors */}
        {selectedBuilding && (
          <Tab eventKey="floors" title="Floors">
            <b>Floors in {selectedBuilding.buildingName}</b>
            <AddFloor
              trainingCenterId={selectedTrainingCenter._id}
              buildingId={selectedBuilding._id}
              setSelectedBuilding={setSelectedBuilding}
            />
            <FloorList
              floorData={selectedBuilding.floors || []}
              setSelectedFloor={setSelectedFloor}
              onEditClick={handleEditFloor}  // Pass floor edit handler
              onDeleteClick={(item) => handleDelete(item, "floor")}  // Pass delete handler
              trainingCenterId={selectedTrainingCenter._id}
              buildingId={selectedBuilding._id}
            
            />
          </Tab>
        )}

        {/* Tab for Rooms */}
        {selectedFloor && (
          <Tab eventKey="rooms" title="Rooms">
            <b>Rooms on Floor {selectedFloor.floorNumber}</b>
            <AddRoom
              trainingCenterId={selectedTrainingCenter._id}
              buildingId={selectedBuilding._id}
              floorId={selectedFloor._id}
              setSelectedFloor={setSelectedFloor}
            />
            <RoomList
              roomData={selectedFloor.rooms || []}
              onEditClick={handleEditRoom}  // Pass room edit handler
              onDeleteClick={(item) => handleDelete(item, "room")}  // Pass delete handler
              trainingCenterId={selectedTrainingCenter._id}
              buildingId={selectedBuilding._id}
              floorId={selectedFloor._id}
            />
          </Tab>
        )}
      </Tabs>

      {/* Modal for editing building */}
       <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Building</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <label>Building Name</label>
            <input
              type="text"
              className="form-control"
              value={newBuildingName}
              onChange={(e) => setNewBuildingName(e.target.value)}
            />
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEditModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSaveEdit}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal> 
    </div>
  );
};

export default TrainingManagementPage;
