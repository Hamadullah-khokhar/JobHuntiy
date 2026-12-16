import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Analytics from '../pages/Analytics';
import ApplicationDetails from '../pages/ApplicationDetails';
import Applications from '../pages/Applications';
import Dashboard from '../pages/Dashboard';
import Kanban from '../pages/Kanban';
import Login from '../pages/Login';
import Profile from '../pages/Profile';
import Register from '../pages/Register';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Standalone auth routes without sidebar */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Authenticated shell routes */}
      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/applications/:id" element={<ApplicationDetails />} />
        <Route path="/kanban" element={<Kanban />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/profile" element={<Profile />} />
      </Route>

      {/* Root redirect & unknown route fallback */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
