import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import Menu from "./components/Menu";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Dashboard from "./components/Dashboard";
import ModulePage from "./pages/ModulePage";
import OrganizationPage from "./pages/OrganizationPage";
import TraineeAllPage from "./pages/TraineeAllPage";
import RolePage from "./pages/RolePage";
import TrainerPage from "./pages/TrainerPage";
import TrainingCenterPage from "./pages/TrainingManagementPage";
import RequestPage from "./pages/RequestPage";
import SchedulePage from "./pages/SchedulePage";
import EnrollmentPage from "./pages/EnrollmentPage";
import Formatpage from "./pages/FormatPage";
import ConsolidateYearPage from "./pages/Report/ConsolidateYearPage";
import ScheduleReportPage from "./pages/Report/ScheduleReportPage";
import TrainedListPage from "./pages/Report/TrainedListPage";

import HomePage from "./pages/HomePage";

const App = () => {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        {/* Header */}
        <Header />

        {/* Body */}
        <div className="d-flex flex-grow-1">
          {/* Sidebar */}
          <Menu />

          {/* Main Content */}
          <div
            className="flex-grow-1 p-4"
            style={{
              marginLeft: "240px", // Matches the width of the sidebar
              backgroundColor: "#f0f4f8", // Light blue-gray for a fresh and modern look
              minHeight: "100%", // Ensures it stretches to full height
              borderTop: "1px solid #dee2e6", // Subtle separation line
              borderBottom: "1px solid #dee2e6",
            }}
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/modules" element={<ModulePage />} />
              <Route path="/organizations" element={<OrganizationPage />} />
              <Route path="/trainees" element={<TraineeAllPage />} />
              <Route path="/roles" element={<RolePage />} />
              <Route path="/trainers" element={<TrainerPage />} />
              <Route path="/trainingCenters" element={<TrainingCenterPage />} />
              <Route path="/requests" element={<RequestPage />} />
              <Route path="/schedules" element={<SchedulePage />} />

              <Route path="/dashboard" element={<Dashboard />} ></Route>
              <Route
                path="/enrollments/:scheduleId"
                element={<EnrollmentPage />}
              />
              <Route
                path="/formats/:scheduleId"
                element={<Formatpage />}
              ></Route>
              <Route
                path="/reportconsolidate"
                element={<ConsolidateYearPage />}
              ></Route>
              <Route
                path="/reportschedule"
                element={<ScheduleReportPage />}
              ></Route>
              <Route
                path="/reporttrained"
                element={<TrainedListPage />}
              ></Route>
            </Routes>
          </div>
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
};

export default App;
