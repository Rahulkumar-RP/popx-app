import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import AccountSettings from "./pages/AccountSettings";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="page-wrapper">
        <div className="mobile-screen">
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/account" element={<AccountSettings />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
