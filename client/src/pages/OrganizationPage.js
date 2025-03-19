// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import AddOrganization from "../components/Organization/AddOrganization";
// import UpdateOrganization from "../components/Organization/UpdateOrganization";
// import OrganizationList from "../components/Organization/OrganizationList";

// const OrganizationPage = () => {
//   const [organizations, setOrganizations] = useState([]);
//   const [showModal, setShowModal] = useState(false); // State to control modal visibility
//   const [currentOrganization, setCurrentOrganization] = useState(null);

//   // Fetch organizations on component mount
//   useEffect(() => {
//     fetchOrganizations();
//   }, []);

//   // Fetch organization list from API
//   const fetchOrganizations = async () => {
//     try {
//       const response = await axios.get("/api/organizations");
//       if (Array.isArray(response.data)) {
//         setOrganizations(response.data);
//       } else {
//         console.error("Data fetched is not an array:", response.data);
//       }
//     } catch (error) {
//       console.error("Error fetching organizations:", error);
//     }
//   };

//   // Handle adding a new organization
//   const handleAddOrganization = async (newOrganization) => {
//     try {
//       await axios.post("/api/organizations", newOrganization);
//       setShowModal(false); // Close modal after successful addition
//       fetchOrganizations(); // Refresh the list
//     } catch (error) {
//       console.error("Error adding organization:", error);
//     }
//   };

//   // Handle organization updates
//   const handleUpdateOrganization = async (id, updatedData) => {
//     try {
//       await axios.patch(`/api/organizations/${id}`, updatedData);
//       fetchOrganizations(); // Refresh the organization list
//       setCurrentOrganization(null); // Clear current organization
//     } catch (error) {
//       console.error("Error updating organization:", error);
//     }
//   };

//   return (
//     <div className="content-wrapper">
//       <section className="content">
//         <div className="container-fluid">
//           <div className="row">
//             <div className="col-md-12">
//               <div className="card">
//                 <div className="card-header">
//                   <h4 className="card-title">Organization Registration</h4>
//                   <button
//                     className="btn btn-primary"
//                     onClick={() => setShowModal(true)} // Toggle modal visibility
//                   >
//                     Add Organization
//                   </button>
//                 </div>
//                 <div className="card-body">
//                   {/* Show AddOrganization modal when showModal is true */}
//                   {showModal && (
//                     <AddOrganization
//                       onAdd={handleAddOrganization}
//                       onClose={() => setShowModal(false)} // Close the modal
//                     />
//                   )}
//                   {/* Update Organization Form */}
//                   {currentOrganization && (
//                     <UpdateOrganization
//                       currentOrganization={currentOrganization}
//                       onUpdate={handleUpdateOrganization}
//                       setCurrentOrganization={setCurrentOrganization}
//                     />
//                   )}

//                   {/* Organization List */}
//                   <OrganizationList
//                     organizations={organizations}
//                     onEditClick={(organization) =>
//                       setCurrentOrganization(organization)
//                     }
//                     onRefresh={fetchOrganizations} // Refresh list after delete
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default OrganizationPage;
import React, { useState, useEffect } from "react";
import axios from "axios";
import AddOrganization from "../components/Organization/AddOrganization";
import UpdateOrganization from "../components/Organization/UpdateOrganization";
import OrganizationList from "../components/Organization/OrganizationList";

const OrganizationPage = () => {
  const [organizations, setOrganizations] = useState([]);
  const [showModal, setShowModal] = useState(false); // State to control modal visibility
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

  // Handle adding a new organization
  const handleAddOrganization = (newOrganization) => {
    setOrganizations((prevOrganizations) => [
      ...prevOrganizations,
      newOrganization,
    ]);
    setShowModal(false); // Close modal after successful addition
  };

  // Handle organization updates
  const handleUpdateOrganization = async (id, updatedData) => {
    try {
      if (
        window.confirm("Are you sure you want to update this organization?")
      ) {
      await axios.patch(`/api/organizations/${id}`, updatedData);
      fetchOrganizations(); // Refresh the organization list
      alert('Organization update successfully');

      setCurrentOrganization(null); // Clear current organization
      }
    } catch (error) {
      console.error("Error updating organization:", error);
    }
  };


  //   <div className="content-wrapper">
  //     <section className="content">
  //       <div className="container-fluid">
  //         <div className="row">
  //           <div className="col-md-12">
  //             <div className="card">
  //               <div className="card-header">
  //                 <h4 className="card-title">Organization Registration</h4>
  //                 <button
  //                   className="btn btn-primary"
  //                   onClick={() => setShowModal(true)} // Toggle modal visibility
  //                 >
  //                   Add Organization
  //                 </button>
  //               </div>
  //               <div className="card-body">
  //                 {/* Show AddOrganization modal when showModal is true */}
  //                 {showModal && (
  //                   <AddOrganization
  //                     onAdd={handleAddOrganization} // Pass handleAddOrganization to AddOrganization
  //                     onClose={() => setShowModal(false)} // Close the modal
  //                   />
  //                 )}
  //                 {/* Update Organization Form */}
  //                 {currentOrganization && (
  //                   <UpdateOrganization
  //                     currentOrganization={currentOrganization}
  //                     onUpdate={handleUpdateOrganization}
  //                     setCurrentOrganization={setCurrentOrganization}
  //                   />
  //                 )}

  //                 {/* Organization List */}
  //                 <OrganizationList
  //                   organizations={organizations}
  //                   onEditClick={(organization) =>
  //                     setCurrentOrganization(organization)
  //                   }
  //                   onRefresh={fetchOrganizations} // Refresh list after delete
  //                 />
  //               </div>
  //             </div>
  //           </div>
  //         </div>
  //       </div>
  //     </section>
  //   </div>
  // );
  
  return (
    <div className="content-wrapper">
      <section className="content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-12">
              <div className="card">
                  <div className="card-header d-flex justify-content-between align-items-center">
                                    <h4 className="card-title" align="center">
                                    Organization Registration
                                    </h4>
                                    <button
                                        className="btn btn-primary"
                                        onClick={() => setShowModal(true)} // Toggle modal visibility
                                    >
                                        Add Organization
                                    </button>
                                </div>
                <div className="card-body">
                  {/* Show AddOrganization modal when showModal is true */}
                  {showModal && (
                    <AddOrganization
                      onAdd={handleAddOrganization} // Pass handleAddOrganization to AddOrganization
                      onClose={() => setShowModal(false)} // Close the modal
                    />
                  )}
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
