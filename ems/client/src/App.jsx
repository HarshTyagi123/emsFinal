// src/App.js (Example structure, adapt to your existing App.js)
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import AuthProvider from './context/AuthProvider';
import { AuthContext } from './context/AuthProvider';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup'; // Import the Signup component
import AdminDashboard from './components/Dashboard/AdminDashboard';
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Div from './components/Auth/Div';

// Component to check authentication status on load
const AppContent = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true); // Add loading state

  useEffect(() => {
    // Check for token and fetch user data on app load
    const token = localStorage.getItem('token');
    if (token) {
      // Set default auth header for axios
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      const fetchUserData = async () => {
        try {
          const res = await axios.get('http://localhost:5000/api/me'); // Use your backend's getMe endpoint
          setUserData(res.data);
          setIsLoggedIn(true);
        } catch (err) {
          console.error('Failed to fetch user data:', err);
          // If fetching user fails, clear invalid token
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          delete axios.defaults.headers.common['Authorization'];
          setIsLoggedIn(false);
          setUserData(null);
        } finally {
          setLoading(false);
        }
      };

      fetchUserData();
    } else {
      setLoading(false); // No token, not logged in
    }
  }, []);

  const handleLogin = (user) => {
    setIsLoggedIn(true);
    setUserData(user);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    delete axios.defaults.headers.common['Authorization'];
    setIsLoggedIn(false);
    setUserData(null);
  };

  // Show loading indicator while checking auth status
  if (loading) {
    return <div>Loading...</div>; // Or a spinner component
  }

  return (
    <AuthProvider>
      <Div/>
      <Router>
        <Routes>
          
          {/* Public Routes */}
          <Route path="/login" element={!isLoggedIn ? <Login handleLogin={handleLogin} /> : <Navigate to={userData?.role === 'admin' ? '/admin' : '/employee'} />} />
          <Route path="/signup" element={!isLoggedIn ? <Signup handleLogin={handleLogin} /> : <Navigate to={userData?.role === 'admin' ? '/admin' : '/employee'} />} /> {/* Add Signup route */}

          {/* Protected Routes */}
          <Route path="/admin" element={isLoggedIn && userData?.role === 'admin' ? <AdminDashboard changeUser={handleLogout} /> : <Navigate to="/login" />} />
          <Route path="/employee" element={isLoggedIn && userData?.role === 'employee' ? <EmployeeDashboard changeUser={handleLogout} data={userData} /> : <Navigate to="/login" />} />

          {/* Default Route */}
          <Route path="/" element={isLoggedIn ? <Navigate to={userData?.role === 'admin' ? '/admin' : '/employee'} /> : <Navigate to="/login" />} />
        </Routes>
                <ToastContainer 
          position="top-right"
          autoClose={3000} // Close after 3 seconds
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover

        />
      </Router>
    </AuthProvider>
  );
};

export default AppContent;