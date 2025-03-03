import React, { useState } from "react";
import OrganizationSelector from "../../components/Report/selectors/OrganizationSelector";

const TrainingsReport = () => {
  const [selectedOrgs, setSelectedOrgs] = useState([]);
  const [totalOrgs, setTotalOrgs] = useState(0); // Track total organizations
  
    return (
      <div>
        <div>
          <h2 id="center" style={{ textAlign: "center" }}>
              Consolidated Report by Public Body
          </h2>

          <h4>Training Report for</h4>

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
          
      </div>
    );
};



export default TrainingsReport;

