// import React, { useState, useEffect } from "react";
// import AddTrainingCenter from "../components/TrainingCenter/AddTrainingCenter";
// import TrainingCenterList from "../components/TrainingCenter/TrainingCenterList";
// import AddBuilding from "../components/Building/AddBuilding";
// import BuildingList from "../components/Building/BuildingList";
// import AddFloor from "../components/Floor/AddFloor";
// import FloorList from "../components/Floor/FloorList";
// import AddRoom from "../components/Room/AddRoom";
// import RoomList from "../components/Room/RoomList";

// const TrainingManagementPage = () => {
//   const [trainingCenters, setTrainingCenters] = useState([]);
//   const [selectedTrainingCenter, setSelectedTrainingCenter] = useState(null);
//   const [buildings, setBuildings] = useState([]);
//   const [selectedBuilding, setSelectedBuilding] = useState(null);
//   const [selectedFloor, setSelectedFloor] = useState(null);

//   useEffect(() => {
//     const fetchTrainingCenters = async () => {
//       const response = await fetch("/api/trainingCenters");
//       const data = await response.json();
//       setTrainingCenters(data);
//     };
//     fetchTrainingCenters();
//   }, []);

//   useEffect(() => {
//     if (selectedTrainingCenter) {
//       setBuildings(selectedTrainingCenter.buildings || []);
//     }
//   }, [selectedTrainingCenter]);

//   const handleFloorSelect = (floor) => {
//     console.log("Selected floor:", floor);
//     setSelectedFloor(floor);
//   };

//   return (
//     <div className="training-management-container">
//       <style>
//         {`
//           .training-management-container {
//             padding: 20px;
//             max-width: 800px;
//             margin: 0 auto;
//             font-family: Arial, sans-serif;
//           }

//           .title {
//             text-align: center;
//             color: #333;
//             margin-bottom: 20px;
//           }

//           .subtitle {
//             color: #555;
//             margin: 20px 0 10px;
//           }

//           .add-section,
//           .list-section,
//           .building-section,
//           .floor-section,
//           .room-section {
//             margin-bottom: 30px;
//             padding: 15px;
//             border: 1px solid #ccc;
//             border-radius: 8px;
//             background-color: #f9f9f9;
//           }

//           input[type="text"],
//           input[type="number"],
//           button {
//             padding: 10px;
//             margin: 5px 0;
//             border: 1px solid #ccc;
//             border-radius: 4px;
//           }

//           button {
//             background-color: #28a745;
//             color: white;
//             cursor: pointer;
//           }

//           button:hover {
//             background-color: #218838;
//           }
//         `}
//       </style>

//       <h1 className="title">Training Center Management </h1>

//       <section className="add-section">
//         <AddTrainingCenter setTrainingCenters={setTrainingCenters} />

//         <TrainingCenterList
//           trainingCenters={trainingCenters}
//           setSelectedTrainingCenter={setSelectedTrainingCenter}
//         />
//       </section>

//       {selectedTrainingCenter && (
//         <section className="building-section">
//           <h2 className="subtitle">Buildings in {selectedTrainingCenter.locationName}</h2>
//           <AddBuilding
//             trainingCenterId={selectedTrainingCenter._id}
//             setBuildings={setBuildings}
//           />
//           <BuildingList
//             buildingData={buildings}
//             setSelectedBuilding={setSelectedBuilding}
//           />
//         </section>
//       )}

//       {selectedBuilding && (
//         <section className="floor-section">
//           <h2 className="subtitle">Floors in {selectedBuilding.buildingName}</h2>
//           <AddFloor
//             trainingCenterId={selectedTrainingCenter._id}
//             buildingId={selectedBuilding._id}
//             setSelectedBuilding={setSelectedBuilding}
//           />
//           <FloorList
//             floorData={selectedBuilding.floors || []}
//             setSelectedFloor={handleFloorSelect}
//           />
//         </section>
//       )}

//       {selectedFloor && (
//         <section className="room-section">
//           <h2 className="subtitle">Rooms on Floor {selectedFloor.floorNumber}</h2>
//           <AddRoom
//             trainingCenterId={selectedTrainingCenter._id}
//             buildingId={selectedBuilding._id}
//             floorId={selectedFloor._id}
//             setSelectedFloor={setSelectedFloor}
//           />
//           <RoomList roomData={selectedFloor.rooms || []} />
//         </section>
//       )}
//     </div>
//   );
// };

// export default TrainingManagementPage;

import React, { useState, useEffect } from "react";
import { FaEdit, FaTrash } from "react-icons/fa"; // Import icons
import { Tabs, Tab } from "react-bootstrap";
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

  const handleFloorSelect = (floor) => {
    console.log("Selected floor:", floor);
    setSelectedFloor(floor);
  };

  const handleEdit = (item) => {
    // Implement your edit logic here
    console.log("Edit:", item);
  };

  const handleDelete = (item) => {
    // Implement your delete logic here
    console.log("Delete:", item);
  };

  return (
    <div className="training-management-container">
      <h3 className="text-center mb-4">Training Center Management</h3>
      <Tabs defaultActiveKey="trainingCenters" id="training-management-tabs" className="mb-3">
        {/* Tab for Training Centers */}
        <Tab eventKey="trainingCenters" title="Training Centers">
          <AddTrainingCenter setTrainingCenters={setTrainingCenters} />
          <TrainingCenterList
            trainingCenters={trainingCenters}
            setSelectedTrainingCenter={setSelectedTrainingCenter}
            onEditClick={handleEdit}  // Pass edit handler
            onDeleteClick={handleDelete}  // Pass delete handler
          />
        </Tab>

        {/* Tab for Buildings */}
        {selectedTrainingCenter && (
          <Tab eventKey="buildings" title="Buildings">
            <h2>Buildings in {selectedTrainingCenter.locationName}</h2>
            <AddBuilding
              trainingCenterId={selectedTrainingCenter._id}
              setBuildings={setBuildings}
            />
            <BuildingList
              buildingData={buildings}
              setSelectedBuilding={setSelectedBuilding}
              onEditClick={handleEdit}  // Pass edit handler
              onDeleteClick={handleDelete}  // Pass delete handler
            />
          </Tab>
        )}

        {/* Tab for Floors */}
        {selectedBuilding && (
          <Tab eventKey="floors" title="Floors">
            <h2>Floors in {selectedBuilding.buildingName}</h2>
            <AddFloor
              trainingCenterId={selectedTrainingCenter._id}
              buildingId={selectedBuilding._id}
              setSelectedBuilding={setSelectedBuilding}
            />
            <FloorList
              floorData={selectedBuilding.floors || []}
              setSelectedFloor={handleFloorSelect}
              onEditClick={handleEdit}  // Pass edit handler
              onDeleteClick={handleDelete}  // Pass delete handler
            />
          </Tab>
        )}

        {/* Tab for Rooms */}
        {selectedFloor && (
          <Tab eventKey="rooms" title="Rooms">
            <h2>Rooms on Floor {selectedFloor.floorNumber}</h2>
            <AddRoom
              trainingCenterId={selectedTrainingCenter._id}
              buildingId={selectedBuilding._id}
              floorId={selectedFloor._id}
              setSelectedFloor={setSelectedFloor}
            />
            <RoomList
              roomData={selectedFloor.rooms || []}
              onEditClick={handleEdit}  // Pass edit handler
              onDeleteClick={handleDelete}  // Pass delete handler
            />
          </Tab>
        )}
      </Tabs>
    </div>
  );
};

export default TrainingManagementPage;
