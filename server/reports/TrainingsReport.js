
// ReportGenerator.js (React Component)
import React, { useState } from 'react';
import axios from 'axios';

const ReportGenerator = () => {
    const [fiscalYear, setFiscalYear] = useState('');
    const [organizations, setOrganizations] = useState(['Org1', 'Org2', 'Org3']);
    const [selectedOrganizations, setSelectedOrganizations] = useState(organizations);
    const [roles, setRoles] = useState(['Admin', 'Trainer', 'Trainee']);
    const [selectedRoles, setSelectedRoles] = useState(roles);
    const [trainingStatus, setTrainingStatus] = useState('all');
    const [groupBy, setGroupBy] = useState('');
    const [includeHeader, setIncludeHeader] = useState(true);

    const fetchReport = async () => {
        const response = await axios.post('http://localhost:5000/api/reports', {
            fiscalYear,
            organizations: selectedOrganizations,
            roles: selectedRoles,
            trainingStatus,
            groupBy,
            includeHeader
        });
        console.log(response.data);
    };

    return (
        <div>
            <h2>Generate Report</h2>
            <label>Fiscal Year:</label>
            <select onChange={e => setFiscalYear(e.target.value)}>
                <option value='2024'>2024</option>
                <option value='2025'>2025</option>
            </select>

            <label>Select Organizations:</label>
            <select multiple onChange={e => setSelectedOrganizations([...e.target.selectedOptions].map(o => o.value))}>
                {organizations.map(org => <option key={org} value={org}>{org}</option>)}
            </select>

            <label>Select Roles:</label>
            <select multiple onChange={e => setSelectedRoles([...e.target.selectedOptions].map(o => o.value))}>
                {roles.map(role => <option key={role} value={role}>{role}</option>)}
            </select>

            <label>Training Status:</label>
            <select onChange={e => setTrainingStatus(e.target.value)}>
                <option value='all'>All</option>
                <option value='upcoming'>Upcoming</option>
                <option value='completed'>Completed</option>
            </select>

            <label>Group By:</label>
            {['organization', 'role', 'status'].map(option => (
                <label key={option}>
                    <input type='radio' name='groupBy' value={option} onChange={e => setGroupBy(e.target.value)} /> {option}
                </label>
            ))}

            <label>
                <input type='checkbox' checked={includeHeader} onChange={e => setIncludeHeader(e.target.checked)} /> Include Header
            </label>

            <button onClick={fetchReport}>Generate Report</button>
        </div>
    );
};

export default ReportGenerator;