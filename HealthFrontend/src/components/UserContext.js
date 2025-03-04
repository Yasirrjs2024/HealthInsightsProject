// components/UserContext.js
import React, { createContext, useState } from 'react';
export const UserContext = createContext({
    loggedIn: false,
    setLoggedIn: () => {},
    role: 'Patient',
    setRole: () => {},
    username: 'Guest',
    setUsername: () => {},
    id: null,
    setId: () => {},
});
export const UserProvider = ({ children }) => {
    const [loggedIn, setLoggedIn] = useState(false);
    const [role, setRole] = useState('Patient');
    const [username, setUsername] = useState('Guest');
    const [id, setId] = useState(null);
    return (
        <UserContext.Provider value={{ loggedIn, setLoggedIn, role, setRole, username, setUsername, id, setId }}>
            {children}
        </UserContext.Provider>
    );
};
