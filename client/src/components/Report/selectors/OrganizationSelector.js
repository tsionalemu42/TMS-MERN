import React, { useEffect, useState } from 'react';
import axios from 'axios';

const OrganizationSelector = ({ selectedOrgs, setSelectedOrgs, setTotalOrgs }) => {
    const [organizations, setOrganizations] = useState([]);

    useEffect(() => {
        const fetchOrganizations = async () => {
            try {
                const response = await axios.get('/api/reports/organizations');
                setOrganizations(response.data);
                setTotalOrgs(response.data.length); // Send total org count
                setSelectedOrgs(response.data.map(org => org._id)); // Select all by default
            } catch (error) {
                console.error('Error fetching organizations:', error);
            }
        };

        fetchOrganizations();
    }, [setSelectedOrgs, setTotalOrgs]);

    const handleCheckboxChange = (orgId) => {
        setSelectedOrgs((prevSelected) =>
            prevSelected.includes(orgId)
                ? prevSelected.filter((id) => id !== orgId) // Remove if already selected
                : [...prevSelected, orgId] // Add if not selected
        );
    };

    const handleSelectAll = () => {
        setSelectedOrgs(selectedOrgs.length === organizations.length ? [] : organizations.map(org => org._id));
    };

    return (
        <div style={{ width: '650px', padding: '5px', border: '1px solid #ccc', borderRadius: '8px', backgroundColor: '#f9f9f9' }}>
            <label style={{ display: 'flex', alignItems: 'center', fontWeight: 'bold', marginBottom: '5px', paddingLeft: '6px' }}>
                <input
                    type="checkbox"
                    className="form-check-input"

                    checked={selectedOrgs.length === organizations.length}
                    onChange={handleSelectAll}
                    style={{ marginRight: '8px', transform: 'scale(1.2)' }}
                />
                ({selectedOrgs.length} / {organizations.length}) - SELECT ORGANIZATIONS
            </label>

            <div style={{ border: '1px solid #ddd', padding: '5px', maxHeight: '300px', overflowY: 'auto', backgroundColor: '#f9f9f9' }}>
                {organizations.map((org) => (
                    <label key={org._id} style={{ display: 'block', padding: '1px' }}>
                        <input
                            type="checkbox"        
                            className="form-check-input"

                            value={org._id}
                            checked={selectedOrgs.includes(org._id)}
                            onChange={() => handleCheckboxChange(org._id)}
                            style={{ marginRight: '8px' }}
                        />
                        {org.org_name_en}
                    </label>
                ))}
            </div>
        </div>
    );
};

export default OrganizationSelector;
