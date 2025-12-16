'use client';

import { createContext } from 'react';

const GameContext = createContext({
  tiles: [],
  currentMove: [],
  players: [],
  dispatch: () => {},
  currentGameId: null
});

export default GameContext;
