import React, { useState } from 'react';
import axios from 'axios';

const AddOrganization = ({ onAdd }) => {
    const [orgData, setOrgData] = useState({
        segment: '',
        org_name_eng: '',
        org_name_am: '',
        focal_person: { fullname: '', phone: '' },
        location: '',
    });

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
            await axios.post('/api/organizations', orgData);
            onAdd();
            setOrgData({
                segment: '',
                org_name_eng: '',
                org_name_am: '',
                focal_person: { fullname: '', phone: '' },
                location: '',
            });
        } catch (error) {
            console.error('Error adding organization:', error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
           <div><input type="text" name="segment" placeholder="Segment" value={orgData.segment} onChange={handleChange} required /></div> 
           <div><input type="text" name="org_name_eng" placeholder="Org Name (English)" value={orgData.org_name_eng} onChange={handleChange} required /></div> 
           <div><input type="text" name="org_name_am" placeholder="Org Name (Amharic)" value={orgData.org_name_am} onChange={handleChange} required /></div>
            <div><input type="text" name="focal_person.fullname" placeholder="Focal Person Fullname" value={orgData.focal_person.fullname} onChange={handleChange} required /></div>
            <div><input type="text" name="focal_person.phone" placeholder="Focal Person Phone" value={orgData.focal_person.phone} onChange={handleChange} required /></div>
            <div><input type="text" name="location" placeholder="Location" value={orgData.location} onChange={handleChange} required /></div>
            <div><button type="submit">Add Organization</button></div>
        </form>
    );
};

export default AddOrganization;
