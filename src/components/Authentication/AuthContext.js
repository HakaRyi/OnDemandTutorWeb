import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        // load user from LocalStorage
        const savedUser = sessionStorage.getItem('user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        } else {
            // gọi API /me nếu chưa có
            fetch('https://localhost:7069/api/Auth/me', {
                method: 'GET',
                credentials: 'include',
            })
                .then((res) => (res.ok ? res.json() : null))
                .then((data) => {
                    if (data) {
                        setUser(data);
                        sessionStorage.setItem('user', JSON.stringify(data));
                    }
                });
        }
    }, []);

    const logout = async () => {
        const logoutRequest = await fetch('https://localhost:7069/api/Auth/logout', {
            method: 'POST',
            credentials: 'include',
        });
        if (logoutRequest.ok) {
            setUser(null);
            sessionStorage.removeItem('user');
            window.location.reload();
        }
    };

    return <AuthContext.Provider value={{ user, setUser, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
