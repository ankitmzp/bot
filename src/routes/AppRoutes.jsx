import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login"; // <-- ADD THIS
import ProtectedRoute from "./ProtectedRoute";
import NotFound from "../pages/NotFound";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;