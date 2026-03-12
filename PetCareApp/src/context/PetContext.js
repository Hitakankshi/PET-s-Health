import React, { createContext, useState, useContext, useCallback } from 'react';
import { createPet, getPets, getPet, updatePet, deletePet, addHealthRecord, getHealthHistory } from '../services/firebase';
import { useAuth } from './AuthContext';

const PetContext = createContext();

export const usePets = () => {
  const context = useContext(PetContext);
  if (!context) {
    throw new Error('usePets must be used within a PetProvider');
  }
  return context;
};

export const PetProvider = ({ children }) => {
  const { user } = useAuth();
  const [pets, setPets] = useState([]);
  const [activePet, setActivePet] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPets = useCallback(async () => {
    if (!user) return;
    try {
      setLoading(true);
      setError(null);
      const petsList = await getPets(user.uid);
      setPets(petsList);
      if (petsList.length > 0 && !activePet) {
        setActivePet(petsList[0]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [user, activePet]);

  const addPet = async (petData) => {
    if (!user) throw new Error('User not authenticated');
    try {
      setLoading(true);
      setError(null);
      const petId = await createPet(user.uid, petData);
      await fetchPets();
      return petId;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const editPet = async (petId, petData) => {
    if (!user) throw new Error('User not authenticated');
    try {
      setLoading(true);
      setError(null);
      await updatePet(user.uid, petId, petData);
      await fetchPets();
      if (activePet?.id === petId) {
        const updatedPet = await getPet(user.uid, petId);
        setActivePet(updatedPet);
      }
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const removePet = async (petId) => {
    if (!user) throw new Error('User not authenticated');
    try {
      setLoading(true);
      setError(null);
      await deletePet(user.uid, petId);
      await fetchPets();
      if (activePet?.id === petId) {
        const remainingPets = pets.filter(p => p.id !== petId);
        setActivePet(remainingPets.length > 0 ? remainingPets[0] : null);
      }
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const selectPet = (pet) => {
    setActivePet(pet);
  };

  const addScanRecord = async (scanData) => {
    if (!user || !activePet) throw new Error('User or active pet not available');
    try {
      setError(null);
      const recordData = {
        type: 'scan',
        ...scanData,
        petId: activePet.id,
        petName: activePet.name
      };
      await addHealthRecord(user.uid, activePet.id, recordData);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const getPetHealthHistory = async (petId) => {
    if (!user) throw new Error('User not authenticated');
    try {
      setLoading(true);
      const history = await getHealthHistory(user.uid, petId);
      return history;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const value = {
    pets,
    activePet,
    loading,
    error,
    fetchPets,
    addPet,
    editPet,
    removePet,
    selectPet,
    addScanRecord,
    getPetHealthHistory,
  };

  return (
    <PetContext.Provider value={value}>
      {children}
    </PetContext.Provider>
  );
};
