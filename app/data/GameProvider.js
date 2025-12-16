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
  
  const [state, gameDispatch] = useReducer(GameReducer, initialGameData);
  
  useEffect(() => {
    if (user) {
      loadLastGame(user.uid).then(lastGame => {
        if (lastGame) {
          setCurrentGameId(lastGame.id);
          gameDispatch({
            type: "LOAD_GAME",
            tiles: lastGame.tiles,
            currentMove: lastGame.currentMove
          });
        }
      }).catch(console.error);
    }
  }, [user]);
  
  useEffect(() => {
    if (!user) return;
    
    const timer = setTimeout(() => {
      const gameData = {
        tiles: state.tiles,
        currentMove: state.currentMove,
        players: state.players
      };
      
      if (currentGameId) {
        updateGame(currentGameId, gameData).catch(console.error);
      } else {
        saveGame(user.uid, gameData)
          .then(id => setCurrentGameId(id))
          .catch(console.error);
      }
    }, 2000);
    
    return () => clearTimeout(timer);
  }, [state.tiles, state.currentMove, user, currentGameId]);
  
  return (
    <GameContext.Provider value={{ 
      tiles: state.tiles, 
      currentMove: state.currentMove,
      players: state.players,
      dispatch: gameDispatch,
      currentGameId
    }}>
      {children}
    </GameContext.Provider>
  );
}

export default GameProvider;
