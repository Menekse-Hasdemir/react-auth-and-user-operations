import React, { useContext, createContext, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.jsx';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext); 
  return context;
};

export const AuthContextProvider = ({ children }) => {
  const [token, setToken] = useLocalStorage('s11d2', null);
  const [isLoggedIn, setIsLoggedIn] = useState(token);
  const [authUserInfo, setAuthUserInfo] = useState(token);

  const login = async (username, password) => {
    try {
      const response = await axios.post(
        'https://nextgen-project.onrender.com/api/s11d2/login',
        {
          username,
          password,
        }
      );

      if (response.data) {
        setToken(response.data.token);
        setIsLoggedIn(true);
        setAuthUserInfo(username);
        return true;
      }
    } catch (error) {
      console.log('Login hatası', error);
      return false;
    }
  };

  const logout = () => {
    setToken(null);
    setIsLoggedIn(false);
    setAuthUserInfo(null);
    return true;
  };

  return (
    <AuthContext.Provider
      value={{ isLoggedIn, authUserInfo, token, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
