import React from 'react';
import BuildingList from '../Building/BuildingList';

const TrainingCenterDetail = ({ trainingCenter, onBuildingAdd, onBuildingDelete }) => {
    return (
        <div>
            <h2>{trainingCenter.locationName}</h2>
            <button onClick={onBuildingAdd}>Add Building</button>
            <BuildingList
                buildings={trainingCenter.buildings}
                onBuildingDelete={onBuildingDelete}
            />
        </div>
    );
};

export default TrainingCenterDetail;
