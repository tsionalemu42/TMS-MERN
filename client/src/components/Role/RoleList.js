import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";

const RoleList = ({ roles, onEditClick, onDelete, onUpdate }) => {
    const [filter, setFilter] = useState("");
    const [modules, setModules] = useState({});
    const [loading, setLoading] = useState(true);
    const [schedules, setSchedules] = useState([]);

    useEffect(() => {
        const fetchModules = async () => {
            try {
                const response = await axios.get("/api/modules");
                const moduleData = response.data.reduce((acc, module) => {
                    acc[module._id] = module.module_name.en;
                    return acc;
                }, {});
                setModules(moduleData);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching modules:", error);
                setLoading(false);
            }
        };

        const fetchSchedules = async () => {
            try {
                const schedulesResponse = await axios.get("/api/schedules");
                setSchedules(schedulesResponse.data || []);
            } catch (error) {
                console.error("Error fetching schedules:", error);
            }
        };

        fetchModules();
        fetchSchedules();
    }, []);

    const getModuleNames = (moduleIds) => {
        return moduleIds
            .map(id => modules[id])
            .filter(Boolean)
            .join(", ");
    };

    const handleEditClick = (role) => {
        onEditClick(role);
    };

    const handleDeleteClick = async (roleId) => {
        try {
            const isAssignedToSchedule = schedules.some((schedule) =>
                schedule.role_id && schedule.role_id.toString() === roleId.toString()
            );

            if (isAssignedToSchedule) {
                alert(
                    "This role is assigned to one or more schedules and cannot be deleted. Please unassign it before attempting to delete."
                );
                return;
            }

            //const isConfirmed = window.confirm("Are you sure you want to delete the role ?");
            //if (isConfirmed) {
                await onDelete(roleId);
                onUpdate();
            //}
        } catch (error) {
            console.error("Error deleting role:", error);
            //alert("An error occurred while attempting to delete the role.");
        }
    };

    const filteredRoles = roles.filter(role =>
        (role.role_name.en?.toLowerCase().includes(filter.toLowerCase()) || 
        role.role_name.am?.toLowerCase().includes(filter.toLowerCase())  ||
        role.short_name?.toLowerCase().includes(filter.toLowerCase())) 
    );

    return (
        <div className="card-body">
            <table className="table table-bordered table-striped">
                <thead className="bg-primary text-white">
                    <tr>
                        <th style={{ width: "5%" }}>#</th>
                        <th>
                            Role Name
                            <input
                                type="text"
                                className="form-control form-control-sm mt-2"
                                placeholder="Filter roles"
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                            />
                        </th>
                        <th>Modules</th>
                        <th style={{ width: "15%" }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredRoles.length === 0 ? (
                        <tr>
                            <td colSpan="4" className="text-center text-muted">
                                No roles match the filter
                            </td>
                        </tr>
                    ) : (
                        filteredRoles.map((role, index) => (
                            <tr key={role._id}>
                                <td>{index + 1}</td>
                                <td>
                                    <div>
                                        <strong>
                                            {role.short_name ? role.short_name + " - " : ""}
                                            {role.role_name.en}
                                        </strong>
                                        <span> ({role.role_name.am})</span>
                                    </div>
                                </td>
                                <td>
                                    {loading ? (
                                        "Loading modules..."
                                    ) : (
                                        getModuleNames(role.module_ids)
                                    )}
                                </td>
                                <td>
                                    <FaEdit
                                        className="text-primary me-3"
                                        style={{ cursor: "pointer" }}
                                        title="Edit Role"
                                        onClick={() => handleEditClick(role)}
                                    />
                                    <FaTrash
                                        className="text-danger"
                                        style={{ cursor: "pointer" }}
                                        title="Delete Role"
                                        onClick={() => handleDeleteClick(role._id)}
                                    />
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default RoleList;
