// app/data/hooks.js
'use client';

import { useContext } from 'react';
import GameContext from './GameContext';

// Hook do pobrania wszystkich płytek
export function useGameTiles() {
  const { tiles } = useContext(GameContext);
  return tiles;
}

// Hook do aktualnego ruchu
export function useCurrentMove() {
  const { currentMove } = useContext(GameContext);
  return currentMove;
}

// Hook do dispatch
export function useGameDispatch() {
  const { dispatch } = useContext(GameContext);
  return dispatch;
}

// Hook do graczy
export function usePlayers() {
  const { players } = useContext(GameContext);
  return players;
}

// Hook do całego kontekstu
export function useGameContext() {
  return useContext(GameContext);
}

// Hook do wyników graczy
export function usePlayerScores() {
  const { players } = useContext(GameContext);
  return players.map(p => ({ id: p.id, name: p.name, score: p.score }));
}
