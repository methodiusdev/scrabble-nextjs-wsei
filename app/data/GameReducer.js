'use client';

import { calculateWordScore, generatePlayerTiles } from './gameData';

export default function GameReducer(state, action) {
  switch (action.type) {
    
    case 'PLACE_TILE_FROM_HAND': {
      const { playerId, tileId, row, col } = action;
      
      const player = state.players.find(p => p.id === playerId);
      if (!player) return state;
      
      const tile = player.hand.find(t => t.id === tileId);
      if (!tile) return state;
      
      const updatedPlayers = state.players.map(p => {
        if (p.id === playerId) {
          return {
            ...p,
            hand: p.hand.filter(t => t.id !== tileId)
          };
        }
        return p;
      });
      
      const placedTile = {
        id: tileId,
        row,
        col,
        letter: tile.letter,
        player: playerId
      };
      
      return {
        ...state,
        players: updatedPlayers,
        currentMove: [...state.currentMove, placedTile]
      };
    }
    
    case 'RETURN_TILE_TO_HAND': {
      const { tileId } = action;
      
      const tile = state.currentMove.find(t => t.id === tileId);
      if (!tile) return state;
      
      const updatedPlayers = state.players.map(p => {
        if (p.id === tile.player) {
          return {
            ...p,
            hand: [...p.hand, {
              id: tile.id,
              letter: tile.letter,
              value: tile.letter.charCodeAt(0) // wartość z gameData
            }]
          };
        }
        return p;
      });
      
      const updatedCurrentMove = state.currentMove.filter(t => t.id !== tileId);
      
      return {
        ...state,
        players: updatedPlayers,
        currentMove: updatedCurrentMove
      };
    }
    
    case 'CONFIRM_MOVE': {
      if (state.currentMove.length === 0) return state;
      
      const playerId = state.currentPlayer;
      const score = calculateWordScore(state.currentMove);
      
      const updatedPlayers = state.players.map(player => {
        if (player.id === playerId) {
          const tilesNeeded = 7 - player.hand.length;
          const newTiles = generatePlayerTiles().slice(0, tilesNeeded);
          
          return { 
            ...player, 
            score: player.score + score,
            hand: [...player.hand, ...newTiles]
          };
        }
        return player;
      });
      
      const nextPlayer = state.currentPlayer === 1 ? 2 : 1;
      
      return {
        ...state,
        tiles: [...state.tiles, ...state.currentMove],
        currentMove: [],
        players: updatedPlayers,
        currentPlayer: nextPlayer
      };
    }
    
    case 'CLEAR_CURRENT_MOVE': {
      const updatedPlayers = state.players.map(player => {
        const playerTiles = state.currentMove.filter(t => t.player === player.id);
        
        if (playerTiles.length > 0) {
          const returnedTiles = playerTiles.map(t => ({
            id: t.id,
            letter: t.letter,
            value: t.letter.charCodeAt(0)
          }));
          
          return {
            ...player,
            hand: [...player.hand, ...returnedTiles]
          };
        }
        return player;
      });
      
      return {
        ...state,
        currentMove: [],
        players: updatedPlayers
      };
    }
    
    case 'RESET_GAME': {
      return {
        tiles: [],
        currentMove: [],
        players: state.players.map(p => ({
          ...p,
          score: 0,
          hand: generatePlayerTiles()
        })),
        currentPlayer: 1
      };
    }
    
    case 'SWITCH_PLAYER': {
      const nextPlayer = state.currentPlayer === 1 ? 2 : 1;
      return {
        ...state,
        currentPlayer: nextPlayer
      };
    }
    
    case 'LOAD_GAME': {
      return {
        ...state,
        tiles: action.tiles || [],
        currentMove: action.currentMove || []
      };
    }
    
    default:
      return state;
  }
}
