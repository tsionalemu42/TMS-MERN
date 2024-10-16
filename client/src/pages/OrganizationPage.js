import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AddOrganization from '../components/Organization/AddOrganization';
import UpdateOrganization from '../components/Organization/UpdateOrganization';
import OrganizationList from '../components/Organization/OrganizationList';

const OrganizationPage = () => {
    const [organizations, setOrganizations] = useState([]);
    const [currentOrganization, setCurrentOrganization] = useState(null);

    useEffect(() => {
        fetchOrganizations();
    }, []);

    const fetchOrganizations = async () => {
        try {
            const response = await axios.get('/api/organizations');
            setOrganizations(response.data);
        } catch (error) {
            console.error('Error fetching organizations:', error);
        }
    };

    const handleAdd = () => {
        fetchOrganizations();
    };

    const handleUpdate = () => {
        fetchOrganizations();
    };

    const handleDelete = () => {
        fetchOrganizations();
    };

    return (
        <div>
            <h1>Organization Management</h1>
            <AddOrganization onAdd={handleAdd} />
            {currentOrganization && (
                <UpdateOrganization 
                    currentOrganization={currentOrganization} 
                    onUpdate={handleUpdate} 
                    setCurrentOrganization={setCurrentOrganization} 
                />
            )}
            <OrganizationList 
                organizations={organizations} 
                onEditClick={setCurrentOrganization} 
                onDelete={handleDelete} 
            />
        </div>
    );
};

export default OrganizationPage;

