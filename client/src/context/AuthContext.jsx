import { createContext, useState, useEffect, useContext } from 'react';
import api, { registerUser, loginUser, fetchCurrentUser } from '../services/api';

// Create the context object — this is what components will consume
const AuthContext = createContext();

// AuthProvider wraps the entire app and shares auth state everywhere
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);       // logged-in user object
  const [loading, setLoading] = useState(true); // true while we check localStorage on load

  // On first load, check if there's a token in localStorage.
  // If yes, fetch the current user from the backend to restore the session.
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      fetchCurrentUser()
        .then((res) => setUser(res.data))
        .catch(() => {
          // Token is invalid or expired — clear it
          localStorage.removeItem('token');
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  // Register a new user, save the token, set the user in state
  const register = async (formData) => {
    const res = await registerUser(formData);
    localStorage.setItem('token', res.data.token);
    setUser(res.data);
    return res.data;
  };

  // Login, save the token, set the user in state
  const login = async (formData) => {
    const res = await loginUser(formData);
    localStorage.setItem('token', res.data.token);
    setUser(res.data);
    return res.data;
  };

  // Clear token and user — redirect handled by the component
  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook so any component can do: const { user, login, logout } = useAuth()
export const useAuth = () => useContext(AuthContext);
