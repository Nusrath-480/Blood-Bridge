import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import RegisterDonor from "./pages/RegisterDonor";
import RequestBlood from "./pages/RequestBlood";
import AvailableDonors from "./pages/AvailableDonors";
import MapPage from "./pages/MapPage";
import EmergencyAlert from "./pages/emergencyalert";
import SearchPage from "./pages/SearchPage";
import ProfilePage from "./pages/ProfilePage";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />

         {/* Donor Registration */}
        <Route path="/register" element={<RegisterDonor />} />

        {/* Request Blood */}
        <Route path="/request" element={<RequestBlood />} />

        {/* Donor List */}
        <Route path="/donors" element={<AvailableDonors />} />

        {/* Map */}
        <Route path="/map" element={<MapPage />} />

        <Route path="/emergency" element={<EmergencyAlert />} />

        {/* Search */}
        <Route path="/search" element={<SearchPage />} />

        {/* Profile */}
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </Router>
  );
}

export default App;