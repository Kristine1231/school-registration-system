import React from "react";
import { createRoot } from "react-dom/client";
import Homepage from "./pages/Homepage";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Navigation from "./components/Navigation";
import StaffLogin from "./pages/StaffLogin";
import StaffDashboard from "./pages/StaffDashboard"
import ProtectedRoute from "./components/ProtectDashboard";

function App() {
    return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Navigation><Homepage /></Navigation>} />
            <Route path="/register" element={<Navigation><Register /></Navigation>} />
            <Route path="/admin-login" element={<StaffLogin />} />
            <Route path="/admin-dashboard" element={<ProtectedRoute><StaffDashboard /></ProtectedRoute>}/>

            
        </Routes>
    </BrowserRouter>
    );
}

const root = createRoot(document.getElementById("app")!);
root.render(<App />);