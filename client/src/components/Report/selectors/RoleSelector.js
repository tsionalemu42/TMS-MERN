import React, { useEffect, useState } from 'react';
import axios from 'axios';

const RoleSelector = ({ selectedRoles, setSelectedRoles, setTotalRoles }) => {
    const [roles, setRoles] = useState([]);

    useEffect(() => {
        const fetchRoles = async () => {
            try {
                const response = await axios.get('/api/reports/roles');
                setRoles(response.data);
                setTotalRoles(response.data.length); // Send total role count
                setSelectedRoles(response.data.map(role => role._id)); // Select all by default
            } catch (error) {
                console.error('Error fetching roles:', error);
            }
        };

        fetchRoles();
    }, [setSelectedRoles, setTotalRoles]);

    const handleCheckboxChange = (roleId) => {
        setSelectedRoles((prevSelected) =>
            prevSelected.includes(roleId)
                ? prevSelected.filter((id) => id !== roleId) // Remove if already selected
                : [...prevSelected, roleId] // Add if not selected
        );
    };

    const handleSelectAll = () => {
        setSelectedRoles(selectedRoles.length === roles.length ? [] : roles.map(role => role._id));
    };

    return (
        <div style={{ width: '400px', padding: '5px', border: '1px solid #ccc', borderRadius: '8px', backgroundColor: '#f9f9f9' }}>
            <label style={{ display: 'flex', alignItems: 'center', fontWeight: 'bold', marginBottom: '5px', paddingLeft: '6px' }}>
                <input
                    type="checkbox"
                    className="form-check-input"

                    checked={selectedRoles.length === roles.length}
                    onChange={handleSelectAll}
                    style={{ marginRight: '8px', transform: 'scale(1.2)' }}
                />
                ({selectedRoles.length} / {roles.length}) - SELECT ROLES
            </label>

            <div style={{ border: '1px solid #ddd', padding: '5px', maxHeight: '300px', overflowY: 'auto', backgroundColor: '#f9f9f9' }}>
                {roles.map((role) => (
                    <label key={role._id} style={{ display: 'block', padding: '1px' }}>
                        <input
                            type="checkbox"
                            className="form-check-input"

                            value={role._id}
                            checked={selectedRoles.includes(role._id)}
                            onChange={() => handleCheckboxChange(role._id)}
                            style={{ marginRight: '8px' }}
                        />
                        {role.role_name.en}
                    </label>
                ))}
            </div>
        </div>
    );
};

export default RoleSelector;
