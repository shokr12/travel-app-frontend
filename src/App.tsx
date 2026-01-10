import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import FlightsPage from "./pages/FlightsPage";
import HotelsPage from "./pages/HotelPage";
import VisaPage from "./pages/VisaPage";
import SupportPage from "./pages/SupportPage";
import BookingsPage from "./pages/BookingPage";
import Layout from "./components/Layout";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function App() {
  const [user, setUser] = useState<User | null>(
    JSON.parse(localStorage.getItem("user") || "null")
  );
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token")
  );

  const handleAuth = (newToken: string, newUser: User) => {
    console.log("App: handleAuth called with token:", newToken ? "PRESENT" : "MISSING");
    setToken(newToken);
    setUser(newUser);
    localStorage.setItem("token", newToken);
    localStorage.setItem("user", JSON.stringify(newUser));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/login"
          element={
            token ? <Navigate to="/flights" replace /> : <AuthPage onAuth={handleAuth} />
          }
        />

        <Route element={<Layout user={user} onLogout={logout} children={""} />}>
          <Route path="/" element={<Navigate to="/flights" replace />} />
          <Route path="/flights" element={<FlightsPage token={token} user={user} />} />
          <Route path="/hotels" element={<HotelsPage token={token} user={user} />} />
          <Route path="/visa" element={<VisaPage token={token} user={user} />} />
          <Route path="/support" element={<SupportPage token={token} user={user} />} />
          <Route path="/bookings" element={<BookingsPage token={token} user={user} />} />
        </Route>

        <Route
          path="*"
          element={<Navigate to={token ? "/flights" : "/login"} replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}
