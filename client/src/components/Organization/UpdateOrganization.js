import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UpdateOrganization = ({ currentOrganization, onUpdate, setCurrentOrganization }) => {
    const [orgData, setOrgData] = useState({
        segment: '',
        org_name_eng: '',
        org_name_am: '',
        focal_person: { fullname: '', phone: '' },
        location: '',
    });

    useEffect(() => {
        if (currentOrganization) {
            setOrgData(currentOrganization);
        }
    }, [currentOrganization]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name.includes('focal_person')) {
            const key = name.split('.')[1];
            setOrgData((prev) => ({
                ...prev,
                focal_person: { ...prev.focal_person, [key]: value },
            }));
        } else {
            setOrgData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`/api/organizations/${currentOrganization._id}`, orgData);
            onUpdate(currentOrganization._id, orgData);
            setCurrentOrganization(null);
        } catch (error) {
            console.error('Error updating organization:', error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" name="segment" placeholder="Segment" value={orgData.segment} onChange={handleChange} required />
            <input type="text" name="org_name_eng" placeholder="Org Name (English)" value={orgData.org_name_eng} onChange={handleChange} required />
            <input type="text" name="org_name_am" placeholder="Org Name (Amharic)" value={orgData.org_name_am} onChange={handleChange} required />
            <input type="text" name="focal_person.fullname" placeholder="Focal Person Fullname" value={orgData.focal_person.fullname} onChange={handleChange} required />
            <input type="text" name="focal_person.phone" placeholder="Focal Person Phone" value={orgData.focal_person.phone} onChange={handleChange} required />
            <input type="text" name="location" placeholder="Location" value={orgData.location} onChange={handleChange} required />
            <button type="submit">Update Organization</button>
        </form>
    );
};

export default UpdateOrganization;
