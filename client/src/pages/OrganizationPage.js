import React, { useState, useEffect } from "react";
import axios from "axios";
import AddOrganization from "../components/Organization/AddOrganization";
import UpdateOrganization from "../components/Organization/UpdateOrganization";
import OrganizationList from "../components/Organization/OrganizationList";

const OrganizationPage = () => {
  const [organizations, setOrganizations] = useState([]);
  const [currentOrganization, setCurrentOrganization] = useState(null);

  // Fetch organizations on component mount
  useEffect(() => {
    fetchOrganizations();
  }, []);

  // Fetch organization list from API
  const fetchOrganizations = async () => {
    try {
      const response = await axios.get("/api/organizations");
      if (Array.isArray(response.data)) {
        setOrganizations(response.data);
      } else {
        console.error("Data fetched is not an array:", response.data);
      }
    } catch (error) {
      console.error("Error fetching organizations:", error);
    }
  };

  // Handle organization updates
  const handleUpdateOrganization = async (id, updatedData) => {
    try {
      await axios.patch(`/api/organizations/${id}`, updatedData);
      fetchOrganizations(); // Refresh the organization list
      setCurrentOrganization(null); // Clear current organization
    } catch (error) {
      console.error("Error updating organization:", error);
    }
  };

  return (
    <div className="content-wrapper">
      <section className="content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-12">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Organization Management</h3>
                </div>
                <div className="card-body">
                  {/* Add New Organization Form */}
                  <AddOrganization onAdd={fetchOrganizations} />

                  {/* Update Organization Form */}
                  {currentOrganization && (
                    <UpdateOrganization
                      currentOrganization={currentOrganization}
                      onUpdate={handleUpdateOrganization}
                      setCurrentOrganization={setCurrentOrganization}
                    />
                  )}

                  {/* Organization List */}
                  <OrganizationList
                    organizations={organizations}
                    onEditClick={(organization) =>
                      setCurrentOrganization(organization)
                    }
                    onRefresh={fetchOrganizations} // Refresh list after delete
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

export default OrganizationPage;
