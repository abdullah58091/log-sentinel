import { Routes, Route, Navigate } from 'react-router-dom'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'

import Dashboard from './pages/Dashboard'
import Logs from './pages/Logs'
import Incidents from './pages/Incidents'
import IncidentDetails from './pages/IncidentDetails'
import Profile from './pages/Profile'

import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
    return (
        <Routes>

            {/* Public Routes */}
            <Route path="/" element={<Home />} />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />


            {/* Protected Routes */}
            <Route
                element={
                    <ProtectedRoute>
                        <Layout />
                    </ProtectedRoute>
                }
            >

                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/logs" element={<Logs />} />

                <Route path="/incidents" element={<Incidents />} />

                <Route
                    path="/incidents/:id"
                    element={<IncidentDetails />}
                />

                <Route path="/profile" element={<Profile />} />

            </Route>


            {/* Unknown Routes */}
            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />

        </Routes>
    )
}

export default App