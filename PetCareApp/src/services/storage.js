import AsyncStorage from '@react-native-async-storage/async-storage';

export const getItem = async (key, defaultValue = null) => {
  try {
    const json = await AsyncStorage.getItem(key);
    return json ? JSON.parse(json) : defaultValue;
  } catch (error) {
    console.error(`Storage getItem error [${key}]:`, error);
    return defaultValue;
  }
};

export const setItem = async (key, value) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Storage setItem error [${key}]:`, error);
  }
};

export const addToCollection = async (key, item) => {
  try {
    const collection = await getItem(key, []);
    collection.push(item);
    await setItem(key, collection);
    return collection;
  } catch (error) {
    console.error(`Storage addToCollection error [${key}]:`, error);
    return [];
  }
};

export const updateInCollection = async (key, id, updates) => {
  try {
    const collection = await getItem(key, []);
    const index = collection.findIndex((item) => item.id === id);
    if (index !== -1) {
      collection[index] = { ...collection[index], ...updates };
      await setItem(key, collection);
    }
    return collection;
  } catch (error) {
    console.error(`Storage updateInCollection error [${key}]:`, error);
    return [];
  }
};

export const removeFromCollection = async (key, id) => {
  try {
    const collection = await getItem(key, []);
    const filtered = collection.filter((item) => item.id !== id);
    await setItem(key, filtered);
    return filtered;
  } catch (error) {
    console.error(`Storage removeFromCollection error [${key}]:`, error);
    return [];
  }
};

export const clearAll = async () => {
  try {
    await AsyncStorage.clear();
  } catch (error) {
    console.error('Storage clearAll error:', error);
  }
};
