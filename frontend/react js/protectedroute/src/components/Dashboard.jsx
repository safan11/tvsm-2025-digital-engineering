
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('loggedIn');
        navigate('/');
    };

    return (
        <div style={{ textAlign: 'center' }}>
            <h2>Dashboard - Protected</h2>
            
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
};

export default Dashboard;
