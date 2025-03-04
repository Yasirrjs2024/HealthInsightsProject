// dialogs/ManageUsers.js
import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import MessageBoxContext from './MessageBoxContext';
import MessageBoxContext2 from './MessageBoxContext2'; 
import './styles/ManageUsers.css';

const ManageUsers = () => {
    const [users, setUsers] = useState([]);
    const { showMessage } = useContext(MessageBoxContext);
    const { showConfirmDialog } = useContext(MessageBoxContext2);
    const [role, setRole] = useState('');
    const [newUser, setNewUser] = useState({ username: '', email: '', password: '', role: 'patient' });

    useEffect(() => {
        fetchUsers();
    }, [role]);

    const fetchUsers = async () => {
        try {
            let url = "http://localhost:8080/api/users";
            if (role === "") {
                url = "http://localhost:8080/api/users/all"; // Use /all when "All" is selected
            } else {
                url += `?role=${role}`; // Use role filter for patients, doctors, staff
            }
            const response = await axios.get(url);
            setUsers(response.data);
        } catch (error) {
            console.error("Error fetching users:", error);
            showMessage("Failed to fetch users. Please try again.");
        }
    };

    const handleAddUser = async () => {
        if (!newUser.username || !newUser.email || !newUser.password) {
            showMessage('Please fill all fields.');
            return;
        }
        try {
            await axios.post('http://localhost:8080/api/users', newUser);
            setNewUser({ username: '', email: '', password: '', role: 'patient' });
            fetchUsers();
            showMessage('User added successfully!');
        } catch (error) {
            console.error('Error adding user:', error);
            showMessage('Failed to add user. Please try again.');
        }
    };

    const handleDeleteUser = (id) => {
        showConfirmDialog("Are you sure you want to delete this user?", async () => {
            try {
                await axios.delete(`http://localhost:8080/api/users/${id}`);
                fetchUsers();
                showMessage("User deleted successfully!");
            } catch (error) {
                console.error("Error deleting user:", error);
                showMessage("Failed to delete user. Please try again.");
            }
        });
    };

    return (
        <div className="manage-users">
            <h2>Manage Users</h2>
            <div className="filters">
                <label>Filter by role:</label>
                <select value={role} onChange={(e) => setRole(e.target.value)}>
                    <option value="">All</option>
                    <option value="patient">Patients</option>
                    <option value="doctor">Doctors</option>
                    <option value="staff">Staff</option>
                </select>
            </div>
            <table>
                <thead>
                <tr>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {users.map(user => (
                    <tr key={user.id}>
                        <td>{user.username}</td>
                        <td>{user.email}</td>
                        <td>{user.role}</td>
                        <td>
                            <button onClick={() => handleDeleteUser(user.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
            <h3>Add New User</h3>
            <div className="add-user-form">
                <input
                    type="text"
                    placeholder="Username"
                    value={newUser.username}
                    onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={newUser.password}
                    onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                />
                <select
                    value={newUser.role}
                    onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                >
                    <option value="patient">Patient</option>
                    <option value="doctor">Doctor</option>
                    <option value="staff">Staff</option>
                </select>
                <button onClick={handleAddUser}>Add User</button>
            </div>
        </div>
    );
};
export default ManageUsers;
