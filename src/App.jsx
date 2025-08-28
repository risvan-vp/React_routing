import React, { useState } from 'react';
import { Route, Routes, Navigate, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

import Navbar from './Components/Navbar';
import Footer from './Components/Courses/Footer';

import Homepage from './Pages/Homepage';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Gallery from './Pages/Gallery';
import Html from './Components/Courses/Html';
import React11 from './Components/Courses/React11';
import PythonDj from './Components/Courses/PythonDj';
import Python from './Components/Courses/Python';
import Login from './Pages/Login';
import Register from './Pages/Register';
import Settings from './Pages/settings';
import Dashboard from './Pages/Dashboard';
import Profile from './Pages/Profile';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [users, setUsers] = useState([]);

  // ✅ Protected route that saves intended path in query param
  const ProtectedRoute = ({ children }) => {
    const location = useLocation();

    return isAuthenticated ? (
      children
    ) : (
      <Navigate to={`/login?redirect=${location.pathname}`} />
    );
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />

      {isAuthenticated && (
        <div className="text-end p-2">
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={() => setIsAuthenticated(false)}
          >
            Logout
          </button>
        </div>
      )}

      <div className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<Gallery users={users} />} />
          <Route path="/homepage" element={<Homepage />} />

          {/* Dashboard and nested routes */}
          <Route path="/dashboard" element={<Dashboard />} >
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* Login & Register */}
          <Route
            path="/login"
            element={
              <Login
                users={users}
                setIsAuthenticated={setIsAuthenticated}
              />
            }
          />
          <Route
            path="/register"
            element={<Register setUsers={setUsers} />}
          />

          {/* ✅ Protected Courses */}
          <Route
            path="/courses/html"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <Html />
              </ProtectedRoute>
            }
          />
          <Route
            path="/courses/python"
            element={
              <ProtectedRoute >
                <Python />
              </ProtectedRoute>
            }
          />
          <Route
            path="/courses/pythondj"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <PythonDj />
              </ProtectedRoute>
            }
          />
          <Route
            path="/courses/react11"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <React11 />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;
