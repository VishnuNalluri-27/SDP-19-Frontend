import { createContext, useContext, useState, useEffect } from 'react';
import { loginAPI, signupAPI, logoutAPI, getCurrentUser, updateProfileAPI } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Attempt to fetch current user on load. 
        // If we have a valid refresh cookie, the Axios interceptor will automatically
        // fetch a new access token and then successfully get the user data.
        getCurrentUser()
            .then((userData) => {
                setUser(userData);
                localStorage.setItem('cc_user', JSON.stringify(userData));
            })
            .catch(() => {
                localStorage.removeItem('cc_user');
            })
            .finally(() => setLoading(false));
    }, []);

    const login = async (email, password) => {
        try {
            const data = await loginAPI(email, password);
            const userData = { ...data };
            delete userData.token;
            delete userData.type;
            setUser(userData);
            localStorage.setItem('cc_user', JSON.stringify(userData));
            return { success: true };
        } catch (error) {
            let message = 'Invalid email or password.';
            if (error.response && error.response.data && error.response.data.message) {
                message = error.response.data.message;
            } else if (!error.response) {
                message = 'Network error. Backend might be unreachable.';
            }
            return { success: false, message };
        }
    };

    const signup = async (name, email, password, role) => {
        try {
            const data = await signupAPI(name, email, password, role);
            const userData = { ...data };
            delete userData.token;
            delete userData.type;
            setUser(userData);
            localStorage.setItem('cc_user', JSON.stringify(userData));
            return { success: true };
        } catch (error) {
            let message = 'Registration failed.';
            if (error.response && error.response.data && error.response.data.message) {
                message = error.response.data.message;
            } else if (!error.response) {
                message = 'Network error. Backend might be unreachable.';
            }
            return { success: false, message };
        }
    };

    const logout = async () => {
        try {
            await logoutAPI();
        } catch (e) {
            console.error('Logout error', e);
        }
        setUser(null);
    };

    const updateProfile = async (updates) => {
        try {
            const updatedUser = await updateProfileAPI(updates);
            setUser(updatedUser);
            localStorage.setItem('cc_user', JSON.stringify(updatedUser));
        } catch (error) {
            console.error('Profile update failed:', error);
        }
    };

    const refreshUser = async () => {
        try {
            const userData = await getCurrentUser();
            setUser(userData);
            localStorage.setItem('cc_user', JSON.stringify(userData));
        } catch (error) {
            console.error('Failed to refresh user:', error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, signup, logout, updateProfile, refreshUser }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
};
