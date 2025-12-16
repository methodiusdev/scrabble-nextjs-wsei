'use client';

import { useContext } from 'react';
import GameContext from './GameContext';

export function useGameTiles() {
  const { tiles } = useContext(GameContext);
  return tiles;
}

export function useCurrentMove() {
  const { currentMove } = useContext(GameContext);
  return currentMove;
}

export function useGameDispatch() {
  const { dispatch } = useContext(GameContext);
  return dispatch;
}

export function usePlayers() {
  const { players } = useContext(GameContext);
  return players;
}

export function useGameContext() {
  return useContext(GameContext);
}

export function usePlayerScores() {
  const { players } = useContext(GameContext);
  return players.map(p => ({ 
    id: p.id, 
    name: p.name, 
    score: p.score 
  }));
}

export function useCurrentPlayer() {
  const { currentPlayer } = useContext(GameContext);
  return currentPlayer;
}
