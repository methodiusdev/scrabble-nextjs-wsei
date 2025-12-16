'use client';

import { calculateWordScore } from './gameData';

export default function GameReducer(state, action) {
  switch (action.type) {
    
    case 'ADD_TILE': {
      const newTile = {
        id: Date.now(),
        row: action.row,
        col: action.col,
        letter: action.letter,
        player: action.player || 1
      };
      
      return {
        ...state,
        currentMove: [...state.currentMove, newTile]
      };
    }
    
    case 'REMOVE_TILE': {
      return {
        ...state,
        currentMove: state.currentMove.filter(tile => tile.id !== action.tileId)
      };
    }
    
    case 'CLEAR_CURRENT_MOVE': {
      return {
        ...state,
        currentMove: []
      };
    }
    
    case 'CONFIRM_MOVE': {
      if (state.currentMove.length === 0) return state;
      
      const score = calculateWordScore(state.currentMove);
      const playerId = state.currentMove[0].player;
      
      const updatedPlayers = state.players.map(player =>
        player.id === playerId
          ? { ...player, score: player.score + score }
          : player
      );
      
      return {
        ...state,
        tiles: [...state.tiles, ...state.currentMove],
        currentMove: [],
        players: updatedPlayers
      };
    }
    
    case 'RESET_GAME': {
      return {
        tiles: [],
        currentMove: [],
        players: state.players.map(p => ({ ...p, score: 0 }))
      };
    }
    
    case 'SET_CURRENT_MOVE': {
      return {
        ...state,
        currentMove: action.tiles
      };
    }
    
    case 'LOAD_GAME': {
      return {
        ...state,
        tiles: action.tiles || [],
        currentMove: action.currentMove || []
      };
    }
    
    case 'ADD_MOVE': {
      return {
        ...state,
        currentMove: [...state.currentMove, ...action.tiles]
      };
    }
    
    default:
      return state;
  }
}
