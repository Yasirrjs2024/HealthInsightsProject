// App.js
import React, { useState } from 'react';
import axios from 'axios';
import './App.css';
import SignUp from './components/SignUp';
import Login from './components/Login';
import Home from './components/Home';
import StaffDashboard from './components/StaffDashboard';
import PatientDashboard from "./components/PatientDashboard";
import DoctorDashboard from "./components/DoctorDashboard";
import { UserContext } from "./components/UserContext";
import MessageBox from "./dialogs/MessageBox";
import MessageBoxContext from './dialogs/MessageBoxContext';
import {MessageBoxProvider2} from './dialogs/MessageBoxContext2';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import logo from './logo.jpg';

function App() {
    const [loggedIn, setLoggedIn] = useState(false);
    const [role, setRole] = useState('Patient');
    const [username, setUsername] = useState('Guest');
    const [id, setId] = useState(null);
    const [showDropdown, setShowDropdown] = useState(false);
    const [messageBox, setMessageBox] = useState({ message: "", visible: false });

    const showMessage = (message) => { setMessageBox({ message, visible: true }); };
    const hideMessage = () => { setMessageBox({ message: "", visible: false }); };

    const handleLogout = () => {
        axios
            .post('http://localhost:8080/api/auth/logout')
            .then(() => {
                setLoggedIn(false);
                setRole('Patient');
                setUsername('Guest');
                setId(null);
                localStorage.removeItem('token');
                window.location.href = '/';
            })
            .catch((error) => {
                console.log(error);
            });
    };

    return (
        <MessageBoxContext.Provider value={{ showMessage }}>
            <MessageBoxProvider2>
                <div className="App">
                    <UserContext.Provider
                        value={{
                            loggedIn, setLoggedIn, role, setRole,
                            username, setUsername, id, setId, handleLogout,
                        }}>
                        <Router>
                            <header className="fixed-header">
                                <Link to="/" className="logo"> <img src={logo} alt="KTH" /> </Link>
                                <h3>Software Engineering Project Course</h3>
                                <nav>
                                    <Link to="/">Home</Link>
                                    {loggedIn && role === 'Staff' && <Link to="/staffdashboard">Staff Dashboard</Link>}
                                    {loggedIn && role === 'Patient' && <Link to="/patientdashboard">Patient Dashboard</Link>}
                                    {loggedIn && role === 'Doctor' && <Link to="/doctordashboard">Doctor Dashboard</Link>}
                                    {loggedIn && (<Link to="#" onClick={handleLogout}>Logout</Link>)}

                                    {!loggedIn && <div className="dropdown">
                                        <button className="dropbtn" onClick={() => setShowDropdown(!showDropdown)}>Register
                                        </button>
                                        {showDropdown && (<div className="dropdown-content">
                                                <Link to="/signup" onClick={() => setShowDropdown(false)}>New User</Link>
                                                <Link to="/login" onClick={() => setShowDropdown(false)}>LogIn</Link>
                                            </div>
                                        )}
                                    </div>}
                                </nav>
                            </header>
                            <Routes>
                                <Route path="/" element={<Home />} />
                                <Route path="/staffdashboard" element={<StaffDashboard />} />
                                <Route path="/patientdashboard" element={<PatientDashboard />} />
                                <Route path="/doctordashboard" element={<DoctorDashboard />} />
                                <Route path="/login" element={<Login />} />
                                <Route path="/signup" element={<SignUp />} />
                            </Routes>
                        </Router>
                    </UserContext.Provider>
                </div>
                <MessageBox
                    message={messageBox.message}
                    visible={messageBox.visible}
                    onClose={hideMessage}
                />
            </MessageBoxProvider2>
        </MessageBoxContext.Provider>
    );
}
export default App;
