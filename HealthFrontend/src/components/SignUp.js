// components/SignUp.js
import React, {useContext, useState} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './styles.css';
import MessageBoxContext from "../dialogs/MessageBoxContext";

function SignUp() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const navigate = useNavigate();
    const { showMessage } = useContext(MessageBoxContext);
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!username || !password || !email) {
            showMessage("All fields are required!. Please try again.");
            return;
        }
        axios.post('http://localhost:8080/api/auth/signup', {
            username: username,
            password: password,
            email: email
        })
            .then((response) => {
                showMessage('User account created successfully!. Please login.');
                navigate('/');
            })
            .catch((error) => {
                if (error.response && error.response.status === 409) {
                    showMessage('Username or email already exists. Please try again.');
                } else {
                    showMessage('An error occurred. Please try again later.');
                }
                console.log(error);
            });
    };
    return (
        <div>
            <h1>Signup</h1>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>User Name:</label>
                    <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
                </div>
                <div className="form-group">
                    <label>Password:</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <div className="form-group">
                    <label>Email:</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}
export default SignUp;
