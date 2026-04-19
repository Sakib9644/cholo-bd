import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';

import api from './api';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Feed from './pages/Feed';
import Profile from './pages/Profile';
import Messages from './pages/Messages';
import Settings from './pages/Settings';
import Hire from './pages/Hire';
import HireNearby from './pages/HireNearby';
import BhaiHelp from './pages/BhaiHelp';
import SavedPosts from './pages/SavedPosts';
import Search from './pages/Search';
import AdminDashboard from './admin/Dashboard';

// Components
import Navbar from './components/Navbar';

const PrivateRoute = ({ component: Component, isAuthenticated }) => {
    return isAuthenticated ? Component : <Navigate to="/login" />;
};

const AdminRoute = ({ component: Component, isAuthenticated, isAdmin }) => {
    return isAuthenticated && isAdmin ? Component : <Navigate to="/" />;
};

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('auth_token');
        if (token) {
            fetchUser();
        } else {
            setLoading(false);
        }
    }, []);

    const fetchUser = async () => {
        try {
            const token = localStorage.getItem('auth_token');
            if (token) {
                const response = await api.get('/auth/user');
                setIsAuthenticated(true);
                setIsAdmin(response.data.is_admin === 1 || response.data.is_admin === true);
                setUser(response.data);
            }
        } catch (error) {
            localStorage.removeItem('auth_token');
            setIsAuthenticated(false);
            setIsAdmin(false);
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = () => {
        setIsAuthenticated(true);
        fetchUser();
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setIsAdmin(false);
        setUser(null);
        localStorage.removeItem('auth_token');
    };

    if (loading) {
        return <div className="flex items-center justify-center h-screen">Loading...</div>;
    }

    return (
        <div className="bg-gray-50 min-h-screen">
            {isAuthenticated && <Navbar user={user} onLogout={handleLogout} />}
            
            <Routes>
                {/* Public Routes */}
                <Route path="/login" element={<Login onLogin={handleLogin} />} />
                <Route path="/register" element={<Register />} />

                {/* Protected Routes */}
                <Route path="/" element={isAuthenticated ? <Feed user={user} /> : <Navigate to="/login" />} />
                <Route
                    path="/profile/:id"
                    element={PrivateRoute({ component: <Profile currentUser={user} />, isAuthenticated })}
                />
                <Route
                    path="/profile"
                    element={PrivateRoute({ component: <Profile currentUser={user} />, isAuthenticated })}
                />
                <Route path="/messages" element={PrivateRoute({ component: <Messages />, isAuthenticated })} />
                <Route path="/hire-nearby" element={PrivateRoute({ component: <HireNearby />, isAuthenticated })} />
                <Route
                    path="/settings"
                    element={PrivateRoute({ component: <Settings user={user} setUser={setUser} />, isAuthenticated })}
                />
                <Route path="/saved-posts" element={PrivateRoute({ component: <SavedPosts />, isAuthenticated })} />
                <Route path="/hire" element={PrivateRoute({ component: <Hire currentUser={user} />, isAuthenticated })} />
                <Route path="/bhai-help" element={PrivateRoute({ component: <BhaiHelp />, isAuthenticated })} />
                <Route path="/search" element={PrivateRoute({ component: <Search user={user} />, isAuthenticated })} />

                {/* Admin Routes */}
                <Route path="/admin/dashboard" element={AdminRoute({ component: <AdminDashboard />, isAuthenticated, isAdmin })} />

                {/* Catch all */}
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </div>
    );
}

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <Router>
            <App />
        </Router>
    </React.StrictMode>
);
