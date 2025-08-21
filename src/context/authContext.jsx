import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config/api';

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(
        JSON.parse(localStorage.getItem("user")) || null
    );

    const login = async (inputs) => {
        try {
            const res = await axios.post(`${API_BASE_URL}/api/auth/login`, inputs, {
                withCredentials: true,
            });
            setCurrentUser(res.data);
        } catch (error) {
            // Re-throw the error so it can be caught in the Login component
            throw error;
        }
    };

    const logout = async () => {
        await axios.post(`${API_BASE_URL}/api/auth/logout`, {
            withCredentials: true,
        });
        setCurrentUser(null);
    };

    useEffect(() => {
        localStorage.setItem("user", JSON.stringify(currentUser));
    }, [currentUser]);

    return (
        <AuthContext.Provider value={{ currentUser, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
