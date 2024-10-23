

import React from 'react';

import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import ModulePage from './pages/ModulePage';
import OrganizationPage from './pages/OrganizationPage';
import TraineePage from './pages/TraineePage';
import RolePage from './pages/RolePage';

const App = () => {
    return (
        <Router>
            <div className="App">
                <Routes>
                    <Route path="/modules" element={<ModulePage />} />
                    <Route path="/organizations" element={<OrganizationPage />} />
                    <Route path="/trainees" element={<TraineePage />} />
                    <Route path="/roles" element={<RolePage />} />
                </Routes>
            </div>
        </Router>
    );
};

export default App;
