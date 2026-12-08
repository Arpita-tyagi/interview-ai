import { createContext, useState, useEffect } from "react";
import {getMe, login, register, logout } from "./services/auth.api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true)



  // Check existing session on application load
  useEffect(() => {

    const checkAuth = async () => {
      try {
        const data = await getMe();
        setUser(data.user);
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();

  }, []);


  // Login
  const handleLogin = async (email, password) => {
    const data = await login(email, password);
    setUser(data.user);
    return data;
  };


  // Register
  const handleRegister = async (username, email, password) => {
    const data = await register(username, email, password);
    setUser(data.user);
    return data;
  };


  // Logout
  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      setUser(null);
    }
  };


  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading,
        setLoading,  
        handleLogin,
        handleRegister,
        handleLogout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
