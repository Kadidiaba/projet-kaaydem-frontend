import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Search from "./pages/Search";
import Login from "./pages/Login";
import Register from "./pages/Register";
import TripDetail from "./pages/TripDetail";
import Profile from "./pages/Profile";
import BecomeDriver from "./pages/BecomeDriver";
import PublishTrip from "./pages/PublishTrip";
import DriverDashboard from "./pages/DriverDashboard";
import PassengerDashboard from "./pages/PassengerDashboard";
import NotFound from "./pages/NotFound";

import AdminLayout from "./pages/admin/AdminLayout";
import AdminStats from "./pages/admin/AdminStats";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminDriverRequests from "./pages/admin/AdminDriverRequests";
import AdminReports from "./pages/admin/AdminReports";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recherche" element={<Search />} />
          <Route path="/connexion" element={<Login />} />
          <Route path="/inscription" element={<Register />} />
          <Route path="/trajets/:id" element={<TripDetail />} />

          <Route
            path="/profil"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/devenir-conducteur"
            element={
              <ProtectedRoute>
                <BecomeDriver />
              </ProtectedRoute>
            }
          />
          <Route
            path="/passager"
            element={
              <ProtectedRoute>
                <PassengerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/conducteur"
            element={
              <ProtectedRoute role="conducteur">
                <DriverDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/conducteur/publier"
            element={
              <ProtectedRoute role="conducteur">
                <PublishTrip />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminStats />} />
            <Route path="utilisateurs" element={<AdminUsers />} />
            <Route path="demandes-conducteurs" element={<AdminDriverRequests />} />
            <Route path="signalements" element={<AdminReports />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
