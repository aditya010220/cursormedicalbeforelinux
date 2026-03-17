import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
// Add your imports here
import LoginRegister from "./pages/login-register";
import DoctorDashboard from "./pages/doctor-dashboard";
import ReceptionDashboard from "./pages/reception-dashboard";
import LandingPage from "./pages/landing-page";
import PatientDashboard from "./pages/patient-dashboard";
import OperationDashboard from "./pages/operation-dashboard";
import NotFound from "./pages/NotFound";


const Routes = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ErrorBoundary>
          <ScrollToTop />
          <RouterRoutes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/landing-page" element={<LandingPage />} />
            <Route path="/login-register" element={<LoginRegister />} />
            
            {/* Protected Dashboard Routes */}
            <Route 
              path="/patient-dashboard" 
              element={
                <ProtectedRoute allowedRoles={['patient']}>
                  <PatientDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/doctor-dashboard" 
              element={
                <ProtectedRoute allowedRoles={['doctor']}>
                  <DoctorDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/reception-dashboard" 
              element={
                <ProtectedRoute allowedRoles={['reception']}>
                  <ReceptionDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/operation-dashboard" 
              element={
                <ProtectedRoute allowedRoles={['operation']}>
                  <OperationDashboard />
                </ProtectedRoute>
              } 
            />
           
            
            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </RouterRoutes>
        </ErrorBoundary>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default Routes;