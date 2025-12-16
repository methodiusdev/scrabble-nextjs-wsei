import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs,
  getDoc,
  query, 
  where, 
  orderBy,
  limit
} from 'firebase/firestore';
import { db } from './firebase';

// ZAPISZ NOWĄ GRĘ
export async function saveGame(userId, gameData) {
  try {
    const docRef = await addDoc(collection(db, 'games'), {
      userId: userId,
      tiles: gameData.tiles || [],
      currentMove: gameData.currentMove || [],
      players: gameData.players || [],
      currentPlayer: gameData.currentPlayer || 1,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    
    console.log('✅ Gra zapisana:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('❌ Błąd zapisu:', error);
    throw error;
  }
}

// AKTUALIZUJ GRĘ
export async function updateGame(gameId, gameData) {
  try {
    const gameRef = doc(db, 'games', gameId);
    await updateDoc(gameRef, {
      tiles: gameData.tiles || [],
      currentMove: gameData.currentMove || [],
      players: gameData.players || [],
      currentPlayer: gameData.currentPlayer || 1,
      updatedAt: new Date()
    });
    
    console.log('✅ Gra zaktualizowana:', gameId);
  } catch (error) {
    console.error('❌ Błąd aktualizacji:', error);
    throw error;
  }
}

// POBIERZ OSTATNIĄ GRĘ
export async function loadLastGame(userId) {
  try {
    const q = query(
      collection(db, 'games'),
      where('userId', '==', userId),
      orderBy('updatedAt', 'desc'),
      limit(1)
    );
    
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      console.log('ℹ️ Brak zapisanych gier');
      return null;
    }
    
    const docSnap = querySnapshot.docs[0];
    console.log('✅ Wczytano grę:', docSnap.id);
    
    return {
      id: docSnap.id,
      ...docSnap.data()
    };
  } catch (error) {
    console.error('❌ Błąd wczytywania:', error);
    throw error;
  }
}

// POBIERZ WSZYSTKIE GRY
export async function getAllGames(userId) {
  try {
    const q = query(
      collection(db, 'games'),
      where('userId', '==', userId),
      orderBy('updatedAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    
    const games = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    console.log(`✅ Znaleziono ${games.length} gier`);
    return games;
  } catch (error) {
    console.error('❌ Błąd pobierania gier:', error);
    throw error;
  }
}

// USUŃ GRĘ
export async function deleteGame(gameId) {
  try {
    await deleteDoc(doc(db, 'games', gameId));
    console.log('✅ Gra usunięta:', gameId);
  } catch (error) {
    console.error('❌ Błąd usuwania:', error);
    throw error;
  }
}

// POBIERZ KONKRETNĄ GRĘ
export async function getGame(gameId) {
  try {
    const docRef = doc(db, 'games', gameId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      console.log('✅ Gra pobrana:', gameId);
      return {
        id: docSnap.id,
        ...docSnap.data()
      };
    } else {
      console.log('ℹ️ Gra nie istnieje:', gameId);
      return null;
    }
  } catch (error) {
    console.error('❌ Błąd pobierania gry:', error);
    throw error;
  }
}
