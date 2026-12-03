import React, { createContext, useContext, useState, useEffect } from 'react';
import * as authService from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('foodconnect_token') || null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const initAuth = async () => {
            if (token) {
                try {
                    const res = await authService.getMe();
                    if (res.success) {
                        setUser(res.data);
                    } else {
                        logout();
                    }
                } catch (error) {
                    console.error('Session verification failed:', error.message);
                    logout();
                }
            }
            setLoading(false);
        };

        initAuth();
    }, [token]);

    const login = async (email, password) => {
        const res = await authService.login({ email, password });
        if (res.success && res.data.token) {
            localStorage.setItem('foodconnect_token', res.data.token);
            setToken(res.data.token);
            setUser(res.data);
            return res.data;
        }
        throw new Error(res.message || 'Login failed');
    };

    const register = async (userData) => {
        const res = await authService.register(userData);
        if (res.success && res.data.token) {
            localStorage.setItem('foodconnect_token', res.data.token);
            setToken(res.data.token);
            setUser(res.data);
            return res.data;
        }
        throw new Error(res.message || 'Registration failed');
    };

    const logout = () => {
        localStorage.removeItem('foodconnect_token');
        setToken(null);
        setUser(null);
    };

    const updateUser = (updatedData) => {
        setUser((prev) => ({ ...prev, ...updatedData }));
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                isAuthenticated: !!user,
                loading,
                login,
                register,
                logout,
                updateUser
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
