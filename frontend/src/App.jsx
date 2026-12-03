import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToastContainer from './components/Toast';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';

// Donor Pages
import DonorDashboard from './pages/DonorDashboard';
import CreateDonation from './pages/CreateDonation';
import MyDonations from './pages/MyDonations';
import ManageRequests from './pages/ManageRequests';

// Recipient Pages
import RecipientDashboard from './pages/RecipientDashboard';
import AvailableFood from './pages/AvailableFood';
import DonationDetails from './pages/DonationDetails';
import RecipientRequests from './pages/RecipientRequests';
import PickupSchedule from './pages/PickupSchedule';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminDonations from './pages/AdminDonations';
import AdminRequests from './pages/AdminRequests';
import AdminReports from './pages/AdminReports';

// Common
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';

function App() {
    return (
        <AuthProvider>
            <NotificationProvider>
                <Router>
                    <Navbar />
                    <ToastContainer />
                    <div style={{ flex: 1 }}>
                        <Routes>
                            {/* Public Pages */}
                            <Route path="/" element={<Home />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/recipient/food" element={<AvailableFood />} />
                            <Route path="/recipient/food/:id" element={<DonationDetails />} />

                            {/* Donor Routes */}
                            <Route
                                path="/donor/dashboard"
                                element={
                                    <ProtectedRoute allowedRoles={['donor', 'admin']}>
                                        <DonorDashboard />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/donor/donations/create"
                                element={
                                    <ProtectedRoute allowedRoles={['donor', 'admin']}>
                                        <CreateDonation />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/donor/donations"
                                element={
                                    <ProtectedRoute allowedRoles={['donor', 'admin']}>
                                        <MyDonations />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/donor/donations/:id"
                                element={
                                    <ProtectedRoute allowedRoles={['donor', 'admin']}>
                                        <DonationDetails />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/donor/requests"
                                element={
                                    <ProtectedRoute allowedRoles={['donor', 'admin']}>
                                        <ManageRequests />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/donor/pickups"
                                element={
                                    <ProtectedRoute allowedRoles={['donor', 'admin']}>
                                        <PickupSchedule />
                                    </ProtectedRoute>
                                }
                            />

                            {/* Recipient Routes */}
                            <Route
                                path="/recipient/dashboard"
                                element={
                                    <ProtectedRoute allowedRoles={['recipient', 'admin']}>
                                        <RecipientDashboard />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/recipient/requests"
                                element={
                                    <ProtectedRoute allowedRoles={['recipient', 'admin']}>
                                        <RecipientRequests />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/recipient/pickups"
                                element={
                                    <ProtectedRoute allowedRoles={['recipient', 'admin']}>
                                        <PickupSchedule />
                                    </ProtectedRoute>
                                }
                            />

                            {/* Admin Routes */}
                            <Route
                                path="/admin/dashboard"
                                element={
                                    <ProtectedRoute allowedRoles={['admin']}>
                                        <AdminDashboard />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/admin/users"
                                element={
                                    <ProtectedRoute allowedRoles={['admin']}>
                                        <AdminUsers />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/admin/donations"
                                element={
                                    <ProtectedRoute allowedRoles={['admin']}>
                                        <AdminDonations />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/admin/requests"
                                element={
                                    <ProtectedRoute allowedRoles={['admin']}>
                                        <AdminRequests />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/admin/reports"
                                element={
                                    <ProtectedRoute allowedRoles={['admin']}>
                                        <AdminReports />
                                    </ProtectedRoute>
                                }
                            />

                            {/* Profile & Settings */}
                            <Route
                                path="/profile"
                                element={
                                    <ProtectedRoute>
                                        <Profile />
                                    </ProtectedRoute>
                                }
                            />

                            {/* Fallback 404 */}
                            <Route path="*" element={<NotFound />} />
                        </Routes>
                    </div>
                    <Footer />
                </Router>
            </NotificationProvider>
        </AuthProvider>
    );
}

export default App;
