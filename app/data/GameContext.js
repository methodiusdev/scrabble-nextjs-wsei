'use client';

import { createContext } from 'react';

const GameContext = createContext({
  tiles: [],
  currentMove: [],
  players: [],
  currentPlayer: 1,
  dispatch: () => {},
  currentGameId: null
});

export default GameContext;
