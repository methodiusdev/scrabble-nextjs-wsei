import { 
  collection, 
  doc, 
  getDocs, 
  setDoc, 
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit
} from 'firebase/firestore';
import { db } from './firebase';

export async function saveGame(userId, gameData) {
  try {
    const gameRef = doc(db, 'games', `${userId}_${Date.now()}`);
    
    await setDoc(gameRef, {
      userId: userId,
      tiles: gameData.tiles,
      currentMove: gameData.currentMove,
      players: gameData.players,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    
    console.log('Gra zapisana!');
    return gameRef.id;
  } catch (error) {
    console.error('Błąd zapisu:', error);
    throw error;
  }
}

export async function loadLastGame(userId) {
  try {
    const gamesRef = collection(db, 'games');
    const q = query(
      gamesRef, 
      where('userId', '==', userId),
      orderBy('updatedAt', 'desc'),
      limit(1)
    );
    
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      return null;
    }
    
    const gameDoc = querySnapshot.docs[0];
    return {
      id: gameDoc.id,
      ...gameDoc.data()
    };
  } catch (error) {
    console.error('Błąd wczytywania:', error);
    throw error;
  }
}

export async function getAllGames(userId) {
  try {
    const gamesRef = collection(db, 'games');
    const q = query(
      gamesRef,
      where('userId', '==', userId),
      orderBy('updatedAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    
    const games = [];
    querySnapshot.forEach((doc) => {
      games.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    return games;
  } catch (error) {
    console.error('Błąd pobierania gier:', error);
    throw error;
  }
}

export async function updateGame(gameId, gameData) {
  try {
    const gameRef = doc(db, 'games', gameId);
    
    await updateDoc(gameRef, {
      tiles: gameData.tiles,
      currentMove: gameData.currentMove,
      updatedAt: new Date().toISOString()
    });
    
    console.log('Gra zaktualizowana!');
  } catch (error) {
    console.error('Błąd aktualizacji:', error);
    throw error;
  }
}

export async function deleteGame(gameId) {
  try {
    const gameRef = doc(db, 'games', gameId);
    await deleteDoc(gameRef);
    console.log('Gra usunięta!');
  } catch (error) {
    console.error('Błąd usuwania:', error);
    throw error;
  }
}
