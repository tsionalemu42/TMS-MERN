import React from "react";

import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import ModulePage from "./pages/ModulePage";
import OrganizationPage from "./pages/OrganizationPage";
import TraineePage from "./pages/TraineePage";
import RolePage from "./pages/RolePage";
import TrainerPage from "./pages/TrainerPage";
import TrainingCenterPage from "./pages/TrainingManagementPage";
import RequestPage from "./pages/RequestPage";
import SchedulePage from "./pages/SchedulePage";
import EnrollmentPage from "./pages/EnrollmentPage";

const App = () => {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/modules" element={<ModulePage />} />
          <Route path="/organizations" element={<OrganizationPage />} />
          <Route path="/trainees" element={<TraineePage />} />
          <Route path="/roles" element={<RolePage />} />
          <Route path="/trainers" element={<TrainerPage />} />
          <Route path="/trainingCenters" element={<TrainingCenterPage />} />
          <Route path="/requests" element={<RequestPage />} />
          <Route path="/schedules" element={<SchedulePage />} />
          <Route path="/enrollments/:scheduleId" element={<EnrollmentPage />} />
          
        </Routes>
      </div>
    </Router>
  );
};

export default App;
