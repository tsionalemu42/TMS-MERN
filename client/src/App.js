// import React from "react";
// import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
// import Menu from "./components/Menu";
// import Header from "./components/Header";
// import Footer from "./components/Footer";

// import ModulePage from "./pages/ModulePage";
// import OrganizationPage from "./pages/OrganizationPage";
// import TraineePage from "./pages/TraineePage";
// import RolePage from "./pages/RolePage";
// import TrainerPage from "./pages/TrainerPage";
// import TrainingCenterPage from "./pages/TrainingManagementPage";
// import RequestPage from "./pages/RequestPage";
// import SchedulePage from "./pages/SchedulePage";
// import EnrollmentPage from "./pages/EnrollmentPage";

// const App = () => {
//   return (
//     <Router>
//       <div class = "wrapper">
//         <Header />
//         <div style={styles.body}>
//           <Menu />
//           <div style={styles.content}>
//             <Routes>
//               <Route path="/modules" element={<ModulePage />} />
//               <Route path="/organizations" element={<OrganizationPage />} />
//               <Route path="/trainees" element={<TraineePage />} />
//               <Route path="/roles" element={<RolePage />} />
//               <Route path="/trainers" element={<TrainerPage />} />
//               <Route path="/trainingCenters" element={<TrainingCenterPage />} />
//               <Route path="/requests" element={<RequestPage />} />
//               <Route path="/schedules" element={<SchedulePage />} />
//               <Route
//                 path="/enrollments/:scheduleId"
//                 element={<EnrollmentPage />}
//               />
//             </Routes>
//           </div>
//         </div>
//         <Footer />
//       </div>
//     </Router>
//   );
// };

// const styles = {
//   container: {
//     display: "flex",
//     flexDirection: "column",
//     minHeight: "100vh",
//   },
//   body: {
//     display: "flex",
//     flex: 1,
//   },
//   content: {
//     flex: 1,
//     padding: "20px",
//     marginLeft: "200px", // Matches the width of the sidebar
//   },
// };

// export default App;

import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Menu from "./components/Menu";
import Header from "./components/Header";
import Footer from "./components/Footer";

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
      <div className="d-flex flex-column min-vh-100">
        {/* Header */}
        <Header />

        {/* Body */}
        <div className="d-flex flex-grow-1">
          {/* Sidebar */}
          <Menu />

          {/* Main Content */}
          <div className="flex-grow-1 p-4" style={{ marginLeft: "240px" }}>
            <Routes>
              <Route path="/modules" element={<ModulePage />} />
              <Route path="/organizations" element={<OrganizationPage />} />
              <Route path="/trainees" element={<TraineePage />} />
              <Route path="/roles" element={<RolePage />} />
              <Route path="/trainers" element={<TrainerPage />} />
              <Route path="/trainingCenters" element={<TrainingCenterPage />} />
              <Route path="/requests" element={<RequestPage />} />
              <Route path="/schedules" element={<SchedulePage />} />
              <Route
                path="/enrollments/:scheduleId"
                element={<EnrollmentPage />}
              />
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

