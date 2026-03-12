import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, updateProfile } from 'firebase/auth';
import { getFirestore, collection, doc, setDoc, getDoc, getDocs, updateDoc, deleteDoc, query, where, orderBy } from 'firebase/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';

// Firebase configuration - Replace with your own Firebase project config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Auth Services
export const registerUser = async (email, password, displayName) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName });
    return userCredential.user;
  } catch (error) {
    throw error;
  }
};

export const loginUser = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error) {
    throw error;
  }
};

export const logoutUser = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    throw error;
  }
};

export const getCurrentUser = () => {
  return auth.currentUser;
};

export const onAuthStateChange = (callback) => {
  return onAuthStateChanged(auth, callback);
};

// Firestore Services - Pets
export const createPet = async (userId, petData) => {
  try {
    const petRef = doc(collection(db, 'users', userId, 'pets'));
    await setDoc(petRef, {
      ...petData,
      id: petRef.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    return petRef.id;
  } catch (error) {
    throw error;
  }
};

export const getPets = async (userId) => {
  try {
    const petsQuery = query(
      collection(db, 'users', userId, 'pets'),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(petsQuery);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    throw error;
  }
};

export const getPet = async (userId, petId) => {
  try {
    const petRef = doc(db, 'users', userId, 'pets', petId);
    const petSnap = await getDoc(petRef);
    if (petSnap.exists()) {
      return { id: petSnap.id, ...petSnap.data() };
    }
    return null;
  } catch (error) {
    throw error;
  }
};

export const updatePet = async (userId, petId, petData) => {
  try {
    const petRef = doc(db, 'users', userId, 'pets', petId);
    await updateDoc(petRef, {
      ...petData,
      updatedAt: new Date().toISOString()
    });
  } catch (error) {
    throw error;
  }
};

export const deletePet = async (userId, petId) => {
  try {
    const petRef = doc(db, 'users', userId, 'pets', petId);
    await deleteDoc(petRef);
  } catch (error) {
    throw error;
  }
};

// Firestore Services - Health History
export const addHealthRecord = async (userId, petId, recordData) => {
  try {
    const recordRef = doc(collection(db, 'users', userId, 'pets', petId, 'healthHistory'));
    await setDoc(recordRef, {
      ...recordData,
      id: recordRef.id,
      createdAt: new Date().toISOString()
    });
    return recordRef.id;
  } catch (error) {
    throw error;
  }
};

export const getHealthHistory = async (userId, petId) => {
  try {
    const historyQuery = query(
      collection(db, 'users', userId, 'pets', petId, 'healthHistory'),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(historyQuery);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    throw error;
  }
};

// Storage Services
export const uploadImage = async (userId, fileName, blob) => {
  try {
    const storageRef = ref(storage, `users/${userId}/${fileName}`);
    await uploadBytes(storageRef, blob);
    const downloadURL = await getDownloadURL(storageRef);
    return downloadURL;
  } catch (error) {
    throw error;
  }
};

export { auth, db, storage };
