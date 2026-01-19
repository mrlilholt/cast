// src/services/dbService.js
import { db } from './firebase';
import { collection, addDoc, serverTimestamp, query, orderBy, onSnapshot, where } from 'firebase/firestore';

// Common fish species to help autocomplete (we can move this to constants later)
export const COMMON_SPECIES = [
  "Bass (Largemouth)", "Bass (Smallmouth)", "Trout", "Catfish", 
  "Walleye", "Bluegill", "Crappie", "Pike", "Carp", "Perch"
];

export const addCatch = async (userId, userEmail, catchData) => {
  try {
    const docRef = await addDoc(collection(db, "catches"), {
      userId: userId,
      userEmail: userEmail, // <--- NEW: Save the name/email!
      species: catchData.species,
      count: Number(catchData.count),
      length: catchData.length ? Number(catchData.length) : null,
      isPrivate: catchData.isPrivate,
      location: catchData.location,
      timestamp: serverTimestamp(),
      dateString: new Date().toLocaleDateString()
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding catch: ", error);
    throw error;
  }
};

// 2. Real-time listener for the Dashboard
export const subscribeToCatches = (callback) => {
  // Create a query: Get 'catches', sort by newest first
  const q = query(collection(db, "catches"), orderBy("timestamp", "desc"));

  // Listen for changes
  const unsubscribe = onSnapshot(q, (snapshot) => {
    const catches = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(catches);
  });

  return unsubscribe; // Return the cleanup function
};

// 3. (Optional) Get only MY catches for profile
export const subscribeToMyCatches = (userId, callback) => {
  const q = query(
    collection(db, "catches"), 
    where("userId", "==", userId),
    orderBy("timestamp", "desc")
  );
  
  const unsubscribe = onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(data);
  });
  
  return unsubscribe;
};