import React, { useState, useEffect } from 'react';
import axios from 'axios';
import * as Modules from '../components/Module';

const ModulePage = () => {
    const [modules, setModules] = useState([]);
    const [currentModule, setCurrentModule] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false); 
    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [isLoading, setIsLoading] = useState(true); 

    useEffect(() => {
        fetchModules();
    }, []);

    const fetchModules = async () => {
        try {
            const response = await axios.get('/api/modules');
            setModules(response.data);
        } catch (error) {
            console.error('Error fetching modules:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleAdd = () => {
        fetchModules();
        setShowAddModal(false);
    };

    const handleUpdate = async () => {
        try {
            await fetchModules();
            setCurrentModule(null);
            setShowUpdateModal(false);
            alert('Module updated successfully!');
        } catch (error) {
            console.error('Error updating module:', error);
            alert('Failed to update module');
        }
    };

    const handleDelete = async (moduleId) => {
        if (window.confirm('Are you sure you want to delete this module?')) {
            try {
                await axios.delete(`/api/modules/${moduleId}`);
                fetchModules();
                alert('Module deleted successfully');
            } catch (error) {
                console.error('Error deleting module:', error);
                alert('Failed to delete module');
            }
        }
    };

    return (
        <div className="content-wrapper">
            <section className="content">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="card">
                                <div className="card-header d-flex justify-content-between align-items-center">
                                    <h3 className="card-title" align="center">
                                        Module Registration
                                    </h3>
                                </div>

                                <div className="card-body">
                                    {!isLoading && (
                                        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
                                            Add Module
                                        </button>
                                    )}
                                </div>    
                                <div className="card-body">    

                                    {showAddModal && (
                                        <Modules.AddModule
                                            onAdd={handleAdd}
                                            onClose={() => setShowAddModal(false)}
                                        />
                                    )}

                                    {currentModule && showUpdateModal && (
                                        <Modules.UpdateModule
                                            currentModule={currentModule}
                                            onUpdate={handleUpdate}
                                            setCurrentModule={setCurrentModule}
                                        />
                                    )}

                                    <Modules.ModuleList
                                        modules={modules}
                                        onEditClick={(module) => {
                                            setCurrentModule(module);
                                            setShowUpdateModal(true);
                                        }}
                                        onDelete={handleDelete}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ModulePage;
