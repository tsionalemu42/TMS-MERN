import React, { useState, useEffect } from 'react';
import axios from 'axios';
import * as Modules from '../components/Module';


const ModulePage = () => {
    const [modules, setModules] = useState([]);
    const [currentModule, setCurrentModule] = useState(null);

    useEffect(() => {
        console.log("ModulePage is rendering");
        fetchModules();
    }, []);

    const fetchModules = async () => {
        try {
            const response = await axios.get('/api/modules');
            console.log('Fetched modules:', response.data);
            if (Array.isArray(response.data)) {
                setModules(response.data);
            } else {
                console.error('Data fetched is not an array:', response.data);
            }
        } catch (error) {
            console.error('Error fetching modules:', error);
        }
    };

    const handleUpdateModule = async (id, updatedName) => {
        try {
            await axios.patch(`/api/modules/${id}`, { module_name: updatedName });
            console.log("Module updated successfully:", id, updatedName);
            // Optionally update the local state instead of refetching:
            // setModules((prevModules) => 
            //     prevModules.map((module) =>
            //         module._id === id ? { ...module, module_name: updatedName } : module
            //     )
            // );
            fetchModules(); // Refresh the module list after updating
            setCurrentModule(null); // Clear the current module after the update
        } catch (error) {
            console.error('Error updating module:', error);
        }
    };

    return (
        <div>
            <h1>Module Management</h1>
            <Modules.AddModule onAdd={fetchModules} />
            {currentModule && (
                <Modules.UpdateModule 
                    currentModule={currentModule} 
                    onUpdate={handleUpdateModule} 
                    setCurrentModule={setCurrentModule} 
                />
            )}
            <Modules.ModuleList 
                modules={modules} 
                onEditClick={(module) => {
                    console.log("Setting current module for editing:", module); // Log the selected module
                    setCurrentModule(module);
                }} 
                onRefresh={fetchModules} 
            />
        </div>
    );
};

export default ModulePage;
