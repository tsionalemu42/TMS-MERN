import React from 'react';
import DeleteOrganization from './DeleteOrganization';

const OrganizationList = ({ organizations, onEditClick, onDelete }) => {
    if (organizations.length === 0) {
        return <p>No organizations available</p>;
    }

    return (
        <div>
            <h2>Organization List</h2>
            <table border={1}>
                <thead>
                    <tr>
                        <th>Organization Name (English)</th>
                        <th>Organization Name (Amharic)</th>
                        <th>Focal Person Name</th>
                        <th>Focal Person Phone</th>
                        <th>Location</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {organizations.map((org) => (
                        <tr key={org._id}>
                            <td>{org.org_name_eng}</td>
                            <td>{org.org_name_am}</td>
                            <td>{org.focal_person.fullname}</td>
                            <td>{org.focal_person.phone}</td>
                            <td>{org.location}</td>
                            <td>
                                <button onClick={() => onEditClick(org)}>Edit</button>
                                <DeleteOrganization organizationId={org._id} onDelete={onDelete} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default OrganizationList;
