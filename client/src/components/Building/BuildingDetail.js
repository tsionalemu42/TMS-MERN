import React from 'react';
import FloorDetail from '../Floor/FloorDetail';

const BuildingDetail = ({ building, onFloorSelect, onFloorAdd, onFloorDelete }) => {
    if (!building) return <div>Select a building to see details.</div>;

    return (
        <div>
            <h2>{building.buildingName}</h2>
            <button onClick={() => onFloorAdd()}>Add Floor</button>
            <h3>Floors</h3>
            <ul>
                {building.floors && building.floors.length > 0 ? (
                    building.floors.map(floor => (
                        <li key={floor._id} onClick={() => onFloorSelect(floor)}>
                            {floor.floorNumber}
                            <button onClick={() => onFloorDelete(floor._id)}>Delete</button>
                        </li>
                    ))
                ) : (
                    <p>No floors available.</p>
                )}
            </ul>
        </div>
    );
};

export default BuildingDetail;
