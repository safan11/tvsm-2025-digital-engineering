import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();

    const handleLogin = () => {
        localStorage.setItem('loggedIn', 'true');
        navigate('/dashboard');
    };

    return (
        <div style={{ textAlign: 'center' }}>
            <h2>Login Page</h2>
            <button onClick={handleLogin}>Login</button>
        </div>

    )
};

export default Login;
