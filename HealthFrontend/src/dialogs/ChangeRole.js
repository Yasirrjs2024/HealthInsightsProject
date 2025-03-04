// dialogs/ChangeRole.js allows staff to change the role of user.
import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import './styles/ChangeRole.css';
import MessageBoxContext from './MessageBoxContext';

const ChangeRole = () => {
    const [users, setUsers] = useState([]);
    const [selectedUserId, setSelectedUserId] = useState(null);
    const [selectedRoles, setSelectedRoles] = useState({});
    const { showMessage } = useContext(MessageBoxContext);
    const fetchUsers = () => {
        // Fetch users from the server and update the state
        axios.get('http://localhost:8080/api/users/all')
            .then((response) => {
                setUsers(response.data); // Response will now be an array of UserDTO objects
            })
            .catch((error) => {
                console.log(error);
                showMessage("Error fetching users from the server!");
            });
    };
    useEffect(() => {
        fetchUsers();
    }, []);
    const handleRoleChange = async () => {
        try {
            if (!selectedRoles[selectedUserId]) {
                showMessage("Please select a role for the user.");
                return;
            }
            const selectedRole = selectedRoles[selectedUserId];
            await axios.put(`http://localhost:8080/api/users/${selectedUserId}/role`, {
                role: selectedRole,
            });
            const updatedUsers = users.map((user) =>
                user.id === selectedUserId ? { ...user, role: selectedRole } : user
            );
            setUsers(updatedUsers);
            showMessage("User role updated successfully!");
        } catch (error) {
            console.log('Error updating user role:', error);
            showMessage("Error updating user role.");
        }
    };
    return (
        <div className="change-role">
            <h2>Change User Role</h2>
            <table>
                <thead>
                <tr>
                    <th>User Email</th>
                    <th>Current Role</th>
                    <th>Action</th>
                </tr>
                </thead>
                <tbody>
                {users.map((user) => (
                    <tr key={user.id} onClick={() => setSelectedUserId(user.id)}>
                        <td>{user.email}</td>
                        <td>{user.role}</td>
                        <td>
                            <select
                                value={selectedRoles[user.id] || ''}
                                onChange={(e) => setSelectedRoles({ ...selectedRoles, [user.id]: e.target.value })}
                            >
                                <option value="" disabled>Select...</option>
                                <option value="patient">patient</option>
                                <option value="doctor">doctor</option>
                                <option value="staff">staff</option>
                            </select>
                            <button onClick={handleRoleChange}>Change Role</button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};
export default ChangeRole;
