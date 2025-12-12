"use client"

import { Routes, Route, Navigate } from "react-router-dom"
import { useAuth } from "./contexts/AuthContext"
import Layout from "./components/Layout"
import HomePage from "./pages/HomePage"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import OwnerDashboard from "./pages/OwnerDashboard"
import ManagerDashboard from "./pages/ManagerDashboard"
import EmployeeDashboard from "./pages/EmployeeDashboard"
import MarketplacePage from "./pages/MarketplacePage"
import DiamondDetailsPage from "./pages/DiamondDetailsPage"
import LoadingSpinner from "./components/LoadingSpinner"
import AnalyticsPage from "./pages/AnalyticsPage"

function App() {
  const { user, loading } = useAuth()

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <Layout>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/marketplace" element={<MarketplacePage />} />
        <Route path="/diamond/:id" element={<DiamondDetailsPage />} />

        {/* Auth Routes */}
        <Route path="/login" element={!user ? <LoginPage /> : <Navigate to="/dashboard" />} />
        <Route path="/register" element={!user ? <RegisterPage /> : <Navigate to="/dashboard" />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            user ? (
              user.role === "owner" ? (
                <OwnerDashboard />
              ) : user.role === "manager" ? (
                <ManagerDashboard />
              ) : user.role === "employee" ? (
                <EmployeeDashboard />
              ) : (
                <Navigate to="/login" />
              )
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/analytics"
          element={user && user.role === "owner" ? <AnalyticsPage /> : <Navigate to="/dashboard" />}
        />

        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Layout>
  )
}

export default App
