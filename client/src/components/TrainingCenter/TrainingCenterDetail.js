// import React from 'react';
// import BuildingList from '../Building/BuildingList';

// const TrainingCenterDetail = ({ trainingCenter, onBuildingAdd, onBuildingDelete }) => {
//     return (
//         <div>
//             <h2>{trainingCenter.locationName}</h2>
//             <button onClick={onBuildingAdd}>Add Building</button>
//             <BuildingList
//                 buildings={trainingCenter.buildings}
//                 onBuildingDelete={onBuildingDelete}
//             />
//         </div>
//     );
// };

// export default TrainingCenterDetail;

import React from 'react';
import BuildingList from '../Building/BuildingList';

const TrainingCenterDetail = ({ trainingCenter, onBuildingAdd, onBuildingDelete }) => {
    return (
        <div className="card shadow-sm mb-4">
            <div className="card-header bg-secondary text-white">
                <h5 className="mb-0">{trainingCenter.locationName}</h5>
            </div>
            <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h6 className="mb-0">Buildings</h6>
                    <button
                        className="btn btn-primary btn-sm"
                        onClick={onBuildingAdd}
                    >
                        Add Building
                    </button>
                </div>
                <BuildingList
                    buildings={trainingCenter.buildings}
                    onBuildingDelete={onBuildingDelete}
                />
            </div>
        </div>
    );
};

export default TrainingCenterDetail;
