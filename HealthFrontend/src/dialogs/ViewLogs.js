/// dialogs/ViewLogs.js
import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import MessageBoxContext from './MessageBoxContext';
import MessageBoxContext2 from './MessageBoxContext2';
import './styles/ViewLogs.css';

const ViewLogs = () => {
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState('');
    const [logs, setLogs] = useState([]);
    const { showMessage } = useContext(MessageBoxContext);
    const { showConfirmDialog } = useContext(MessageBoxContext2);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await axios.get('http://localhost:8080/api/users/all');
            setUsers(response.data);
        } catch (error) {
            console.error('Error fetching users:', error);
            showMessage('Failed to fetch users.');
        }
    };

    const fetchLogs = async () => {
        if (!selectedUser) {
            showMessage('Please select a user.');
            return;
        }
        try {
            const response = await axios.get(`http://localhost:8080/api/logs/${selectedUser}`);
            setLogs(response.data);
        } catch (error) {
            console.error('Error fetching logs:', error);
            showMessage('Failed to fetch logs.');
        }
    };

    const clearLogs = async () => {
        if (!selectedUser) {
            showMessage('Please select a user.');
            return;
        }
        if (logs.length === 0) {
            showMessage('No logs to clear.');
            return;
        }
        showConfirmDialog("Are you sure you want to clear all logs for this user?", async () => {
            try {
                await axios.delete(`http://localhost:8080/api/logs/${selectedUser}`);
                showMessage("Logs cleared successfully.");
                setLogs([]);
            } catch (error) {
                console.error("Error clearing logs:", error);
                showMessage("Failed to clear logs.");
            }
        });
    }

    return (
        <div className="view-logs">
            <h2>View User Logs</h2>
            <div className="log-controls">
                <label>Select User:</label>
                <select value={selectedUser} onChange={(e) => setSelectedUser(e.target.value)}>
                    <option value="">-- Select User --</option>
                    {users.map(user => (
                        <option key={user.id} value={user.id}>
                            {user.username} ({user.role})
                        </option>
                    ))}
                </select>
                <button onClick={fetchLogs}>Fetch Logs</button>
                <button onClick={clearLogs} style={{marginLeft: '10px'}}>Clear Logs</button>
            </div>
            {logs.length > 0 ? (
                <table>
                    <thead>
                    <tr>
                    <th>Action</th>
                        <th>Details</th>
                        <th>Made By</th>
                        <th>Time</th>
                    </tr>
                    </thead>
                    <tbody>
                    {logs.map(log => (
                        <tr key={log.id}>
                            <td>{log.action}</td>
                            <td>{log.actionDetails}</td>
                            <td>{log.madeBy || "SELF"}</td>
                            <td>{new Date(log.timestamp).toLocaleString()}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            ) : (
                <p>No logs available for this user.</p>
            )}
        </div>
    );
};
export default ViewLogs;
