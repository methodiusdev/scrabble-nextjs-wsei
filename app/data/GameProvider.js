'use client';

import { useReducer, useEffect, useState } from "react";
import GameContext from "./GameContext";
import GameReducer from "./GameReducer";
import { initialGameData } from "./gameData";
import { useAuth } from "@/app/lib/AuthContext";
import { saveGame, loadLastGame, updateGame } from "@/app/lib/firestoreService";

function GameProvider({ children }) {
  const { user } = useAuth();
  const [currentGameId, setCurrentGameId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  
  const [state, gameDispatch] = useReducer(GameReducer, initialGameData);
  
  useEffect(() => {
    if (user) {
      loadLastGame(user.uid)
        .then(lastGame => {
          if (lastGame) {
            console.log('Wczytano ostatnią grę');
            setCurrentGameId(lastGame.id);
            gameDispatch({
              type: "LOAD_GAME",
              tiles: lastGame.tiles,
              currentMove: lastGame.currentMove,
              players: lastGame.players,
              currentPlayer: lastGame.currentPlayer
            });
          } else {
            console.log('Brak zapisanej gry - nowa gra');
          }
          setIsLoading(false);
        })
        .catch(error => {
          console.error('Błąd wczytywania:', error);
          setIsLoading(false);
        });
    } else {
      setIsLoading(false);
    }
  }, [user]);
  
  useEffect(() => {
    if (!user || isLoading) return;
    
    const timer = setTimeout(() => {
      const gameData = {
        tiles: state.tiles,
        currentMove: state.currentMove,
        players: state.players,
        currentPlayer: state.currentPlayer
      };
      
      if (currentGameId) {
        // Aktualizuj istniejącą grę
        updateGame(currentGameId, gameData)
          .catch(error => console.error('Auto-save błąd:', error));
      } else {
        // Utwórz nową grę
        saveGame(user.uid, gameData)
          .then(id => {
            console.log('💾 Nowa gra zapisana');
            setCurrentGameId(id);
          })
          .catch(error => console.error('Save błąd:', error));
      }
    }, 2000);
    
    return () => clearTimeout(timer);
  }, [state.tiles, state.currentMove, state.players, state.currentPlayer, user, currentGameId, isLoading]);
  
  return (
    <GameContext.Provider value={{ 
      tiles: state.tiles, 
      currentMove: state.currentMove,
      players: state.players,
      currentPlayer: state.currentPlayer,
      dispatch: gameDispatch,
      currentGameId: currentGameId
    }}>
      {children}
    </GameContext.Provider>
  );
}

export default GameProvider;
