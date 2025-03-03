import React, { useState } from "react";
import OrganizationSelector from "../../components/Report/selectors/OrganizationSelector";
import RoleSelector from "../../components/Report/selectors/RoleSelector";
import YearSelector from "../../components/Report/selectors/YearSelector";
import EnrollmentStatusSelector from "../../components/Report/selectors/EnrollmentStatusSelector";
import RequestStatusSelector from "../../components/Report/selectors/RequestStatusSelector";

const TrainingsReport = () => {
  const [selectedOrgs, setSelectedOrgs] = useState([]);
  const [totalOrgs, setTotalOrgs] = useState(0); // Track total organizations
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [totalRoles, setTotalRoles] = useState(0); // Track total roles
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedEnrollmentStatus, setSelectedEnrollmentStatus] = useState("All");
  const [selectedRequestStatus, setSelectedRequestStatus] = useState("All");


    return (
      <div>
        <div>
          <h2 id="center" style={{ textAlign: "center" }}>
              Check All Selectors Here Before Implementing...
          </h2>

          <h4>Selectors For:</h4>

          {/* Pass total org count from OrganizationSelector */}
          <OrganizationSelector selectedOrgs={selectedOrgs} setSelectedOrgs={setSelectedOrgs} setTotalOrgs={setTotalOrgs} />

          <p>
              Selected Organizations:{" "}
              {selectedOrgs.length === totalOrgs
                  ? "All"
                  : selectedOrgs.length === 0
                  ? "None"
                  : selectedOrgs.join(", ")}
          </p>
        </div>
          
        <div>

          {/* Pass total org count from RoleSelector */}
          <RoleSelector selectedRoles={selectedRoles} setSelectedRoles={setSelectedRoles} setTotalRoles={setTotalRoles} />

          <p>
              Selected Roles:{" "}
              {selectedRoles.length === totalRoles
                  ? "All"
                  : selectedRoles.length === 0
                  ? "None"
                  : selectedRoles.join(", ")}
          </p>
        </div>

        <div>
          {/* Year Selector */}
          <YearSelector selectedYear={selectedYear} setSelectedYear={setSelectedYear} />

          <p>
              <strong>Selected Year:</strong> {selectedYear}
          </p>

        </div>

        <div>
          {/* Enrollment Selector */}
          <EnrollmentStatusSelector selectedEnrollmentStatus={selectedEnrollmentStatus} setSelectedEnrollmentStatus={setSelectedEnrollmentStatus} />

          <p>
              <strong>Selected Enrollement Status:</strong> {selectedEnrollmentStatus}
          </p>

        </div>

        <div>
          {/* Request Selector */}
          <RequestStatusSelector selectedRequestStatus={selectedRequestStatus} setSelectedRequestStatus={setSelectedRequestStatus} />

          <p>
              <strong>Selected Request Status:</strong> {selectedRequestStatus}
          </p>

        </div>

      </div>
    );
};



export default TrainingsReport;

