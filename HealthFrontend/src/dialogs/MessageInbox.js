// dialogs/MessageInbox.js
import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import './styles/MessageInbox.css';
import MessageBoxContext from './MessageBoxContext';
import { UserContext } from '../components/UserContext';

const MessageInbox = () => {
    const [messages, setMessages] = useState([]);
    const [users, setUsers] = useState([]);
    const [selectedUserId, setSelectedUserId] = useState('');
    const [messageContent, setMessageContent] = useState('');
    const { id: loggedInUserId, username } = useContext(UserContext);
    const { showMessage } = useContext(MessageBoxContext);

    // Fetch all users (excluding the logged-in user)
    useEffect(() => {
        axios.get('http://localhost:8080/api/users/all', {
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` },
        })
            .then((response) => {
                setUsers(response.data.filter(user => user.id !== loggedInUserId));
            })
            .catch((error) => {
                console.error('Error fetching users:', error);
                showMessage('Failed to fetch users. Please try again.');
            });
    }, [loggedInUserId, showMessage]);

    // Fetch received messages when inbox opens
    useEffect(() => {
        if (loggedInUserId) {
            fetchReceivedMessages();
        }
    }, [loggedInUserId]);

    // Fetch received messages (all messages sent to logged-in user)
    const fetchReceivedMessages = () => {
        axios.get(`http://localhost:8080/api/messages/received`, {
            params: { receiverId: loggedInUserId },
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` },
        })
            .then((response) => {
                setMessages(response.data);
            })
            .catch((error) => {
                console.error('Error fetching messages:', error);
                showMessage('Failed to fetch received messages.');
            });
    };

    // Fetch conversation with a selected user
    const fetchMessages = (receiverId) => {
        axios.get(`http://localhost:8080/api/messages/conversation`, {
            params: { senderId: loggedInUserId, receiverId },
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` },
        })
            .then((response) => {
                setMessages(response.data);
            })
            .catch((error) => {
                console.error('Error fetching messages:', error);
                showMessage('Failed to fetch messages.');
            });
    };

    // Send a message to the selected user
    const sendMessage = () => {
        if (!selectedUserId || !messageContent.trim()) {
            showMessage('Please select a recipient and write a message.');
            return;
        }

        axios.post(
            `http://localhost:8080/api/messages`,
            {
                sender: { id: loggedInUserId },
                receiver: { id: selectedUserId },
                content: messageContent,
            },
            {
                headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` },
            }
        )
            .then(() => {
                showMessage('Message sent successfully!');
                setMessageContent('');
                fetchMessages(selectedUserId);
            })
            .catch((error) => {
                console.error('Error sending message:', error);
                showMessage('Failed to send message. Please try again.');
            });
    };

    const clearMessages = () => {
        if (!loggedInUserId) {
            showMessage('User ID is missing. Please try again.');
            return;
        }
        if (!window.confirm("Are you sure you want to delete all messages? This action cannot be undone.")) {
            return;
        }
        axios.delete(`http://localhost:8080/api/messages/delete?userId=${loggedInUserId}`, {
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` },
        })
            .then(() => {
                showMessage('All messages deleted successfully.');
                setMessages([]); // ✅ Clear frontend messages instantly
            })
            .catch((error) => {
                console.error('Error deleting messages:', error);
                showMessage('Failed to delete messages. Please try again.');
            });
    };

    return (
        <div className="message-inbox">
            <h2>Messages</h2>
            <div className="message-controls">
                <select
                    value={selectedUserId}
                    onChange={(e) => {
                        const selectedId = e.target.value;
                        setSelectedUserId(selectedId);

                        // If "All Messages" is selected, fetch received messages
                        if (selectedId === "") {
                            fetchReceivedMessages();
                        } else {
                            fetchMessages(selectedId);
                        }
                    }}
                >
                    <option value="">All Messages</option>
                    {users.map(user => (
                        <option key={user.id} value={user.id}>
                            {user.username} ({user.role})
                        </option>
                    ))}
                </select>
                <textarea
                    value={messageContent}
                    onChange={(e) => setMessageContent(e.target.value)}
                    placeholder="Write your message..."
                ></textarea>
                <div className="button-container">
                    <button onClick={sendMessage}>Send Message</button>
                    <button onClick={clearMessages}>Clear Messages</button>
                </div>
            </div>
            <div className="message-list">
                {messages.length > 0 ? (
                    <ul>
                        {messages.map((msg, index) => (
                            <li key={index} className={msg.senderUsername === username ? 'sent' : 'received'}>
                                <p><strong>{msg.senderUsername}:</strong> {msg.content}</p>
                                <span>{new Date(msg.dateSent).toLocaleString()}</span>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>No messages found.</p>
                )}
            </div>
        </div>
    );
};
export default MessageInbox;
