// dialogs/UserProfile.js
import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { UserContext } from '../components/UserContext';
import MessageBoxContext from './MessageBoxContext';
import './styles/UserProfile.css';

const UserProfile = () => {
    const [profile, setProfile] = useState({ username: '', email: '', role: '' });
    const [newEmail, setNewEmail] = useState('');
    const { username } = useContext(UserContext);
    const { showMessage } = useContext(MessageBoxContext);
    useEffect(() => {
        // Fetch user profile on component mount
        fetchProfile();
    }, []);

    const fetchProfile = () => {
        axios
            .get(`http://localhost:8080/api/users/profile`, {
                params: { username },
            })
            .then((response) => {
                setProfile(response.data);
                setNewEmail(response.data.email); // Pre-fill email for editing
            })
            .catch((error) => {
                console.error('Error fetching profile:', error);
                showMessage('Failed to fetch profile. Please try again.');
            });
    };
    const handleUpdate = (e) => {
        e.preventDefault();
        if (!newEmail) {
            showMessage('Email cannot be empty.');
            return;
        }
        axios
            .put(`http://localhost:8080/api/users/profile`, {
                email: newEmail,
                role: profile.role, // Role remains unchanged
            }, {
                params: { username },
            })
            .then(() => {
                showMessage('Profile updated successfully!');
                fetchProfile(); // Refresh profile after update
            })
            .catch((error) => {
                console.error('Error updating profile:', error);
                showMessage('Failed to update profile. Please try again.');
            });
    };
    return (
        <div className="user-profile">
            <h2>My Profile</h2>
            <table>
                <tbody>
                <tr>
                    <th>Username:</th>
                    <td>{profile.username}</td>
                </tr>
                <tr>
                    <th>Role:</th>
                    <td>{profile.role}</td>
                </tr>
                </tbody>
            </table>
            <form onSubmit={handleUpdate}>
                <div className="form-group">
                    <label>Email:</label>
                    <input
                        type="email"
                        value={newEmail}
                        onChange={(e) => setNewEmail(e.target.value)}
                    />
                </div>
                <button type="submit">Update Email</button>
            </form>
        </div>
    );
};
export default UserProfile;
