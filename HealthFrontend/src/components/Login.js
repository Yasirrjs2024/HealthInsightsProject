// components/Login.js
import React, { useState, useContext } from 'react';
import axios from 'axios';
import './styles.css';
import { useNavigate } from 'react-router-dom';
import MessageBoxContext from '../dialogs/MessageBoxContext';
import { UserContext } from "./UserContext";

function Login() {
    const [inputUsername, setInputUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const { setLoggedIn, setRole, setUsername, setId } = useContext(UserContext);
    const { showMessage } = useContext(MessageBoxContext);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!inputUsername || !password) {
            showMessage("All fields are required! Please try again.");
            return;
        }
        axios.post('http://localhost:8080/api/auth/login', {
            username: inputUsername,
            password: password
        })
            .then((response) => {
                if (response.status === 200) {
                    const userData = response.data;
                    // Update context
                    setUsername(inputUsername);
                    setId(userData.id);
                    setRole(userData.role);
                    setLoggedIn(true);
                    // Store user information in localStorage
                    localStorage.setItem('token', userData.token);
                    localStorage.setItem('userId', userData.id);
                    localStorage.setItem('username', inputUsername);
                    localStorage.setItem('role', userData.role);
                    // Navigate based on role
                    switch (userData.role) {
                        case 'patient':
                            navigate('/patientdashboard');
                            break;
                        case 'doctor':
                            navigate('/doctordashboard');
                            break;
                        case 'staff':
                            navigate('/staffdashboard');
                            break;
                        default:
                            navigate('/');
                    }
                    showMessage('Login is successful!');
                } else {
                    showMessage('Login failed. Please check your credentials and try again.');
                }
            })
            .catch(() => {
                showMessage('Login failed. Please check your credentials and try again.');
            });
    };
    return (
        <div>
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>User name:</label>
                    <input
                        type="text"
                        value={inputUsername}
                        onChange={(e) => setInputUsername(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label>Password:</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}
export default Login;
