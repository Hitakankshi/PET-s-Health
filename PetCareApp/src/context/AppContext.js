import React, { createContext, useContext, useState, useEffect } from 'react';
import { getItem, setItem } from '../services/storage';
import { STORAGE_KEYS } from '../utils/constants';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

export const AppProvider = ({ children }) => {
  const [activePetId, setActivePetIdState] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAppState();
  }, []);

  const loadAppState = async () => {
    const storedId = await getItem(STORAGE_KEYS.ACTIVE_PET_ID);
    if (storedId) setActivePetIdState(storedId);
    setLoading(false);
  };

  const setActivePetId = async (id) => {
    setActivePetIdState(id);
    await setItem(STORAGE_KEYS.ACTIVE_PET_ID, id);
  };

  return (
    <AppContext.Provider value={{ activePetId, setActivePetId, loading }}>
      {children}
    </AppContext.Provider>
  );
};
