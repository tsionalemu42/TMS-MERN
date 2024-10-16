import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UpdateModule = ({ currentModule, onUpdate, setCurrentModule }) => {
    const [moduleName, setModuleName] = useState(currentModule?.module_name || '');

    // Update the moduleName state when currentModule changes
    // useEffect(() => {
    //     setModuleName(currentModule?.module_name || '');
    // }, [currentModule]);
    useEffect(() => {
        console.log("Current Module:", currentModule); // Log the current module
        setModuleName(currentModule?.module_name || '');
    }, [currentModule]);
    
    const handleUpdate = async (e) => {
        e.preventDefault(); // Prevent the default form submission behavior
        try {
            await axios.patch(`/api/modules/${currentModule._id}`, { module_name: moduleName });
            onUpdate(currentModule._id, moduleName); // Call the update function passed from the parent
            setModuleName(''); // Reset the input field
            setCurrentModule(null); // Clear the current module after the update
        } catch (error) {
            console.error('Error updating module:', error);
        }
    };
    
    return (
        <form onSubmit={handleUpdate}>
            <input
                type="text"
                placeholder="Module Name"
                value={moduleName}
                onChange={(e) => setModuleName(e.target.value)}
                required
            />
            <button type="submit">Update Module</button>
        </form>
    );
};

export default UpdateModule;
