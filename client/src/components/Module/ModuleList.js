import React from 'react';
import DeleteModule from './DeleteModule'; // Import the DeleteModule component

const ModuleList = ({ modules, onEditClick, onRefresh }) => {
    if (modules.length === 0) {
        return <p>No modules available</p>;
    }

    return (
        <div>
            <h2>Module List</h2>
            <ul>
                {modules.map((module) => (
                    <li key={module._id}>
                        {module.module_name}
                        <button 
                            onClick={() => {
                                console.log("Editing module:", module); // Log the module being edited
                                onEditClick(module);
                            }}
                        >
                            Edit
                        </button>
                        <DeleteModule 
                            moduleId={module._id} 
                            onDelete={onRefresh} // Call onRefresh to refresh the module list after deletion
                        />
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ModuleList;
