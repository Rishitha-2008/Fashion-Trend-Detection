import React, { createContext, useContext, useState, useEffect } from 'react';
import apiService, { BASE_URL } from '../services/api';

const BackendContext = createContext();

export const BackendProvider = ({ children }) => {
  const [status, setStatus] = useState({
    online: false,
    checking: true,
    data: null,
    error: null,
    lastChecked: null,
  });

  const checkStatus = async () => {
    setStatus((prev) => ({ ...prev, checking: true, error: null }));
    try {
      const res = await apiService.getStatus();
      setStatus({
        online: true,
        checking: false,
        data: res,
        error: null,
        lastChecked: new Date(),
      });
    } catch (err) {
      setStatus({
        online: false,
        checking: false,
        data: null,
        error: err.message,
        lastChecked: new Date(),
      });
    }
  };

  useEffect(() => {
    checkStatus();
    // Re-check periodically every 30 seconds
    const interval = setInterval(checkStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <BackendContext.Provider value={{ status, checkStatus, BASE_URL }}>
      {children}
    </BackendContext.Provider>
  );
};

export const useBackend = () => useContext(BackendContext);
