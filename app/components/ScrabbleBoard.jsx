'use client';

import { useState } from 'react';
import { useGameTiles, useCurrentMove, useGameDispatch } from '@/app/data/hooks';
import { LETTER_VALUES } from '@/app/data/gameData';
import ScrabbleCell from './ScrabbleCell';
import './ScrabbleBoard.css';

export default function ScrabbleBoard() {
  const tiles = useGameTiles();
  const currentMove = useCurrentMove();
  const dispatch = useGameDispatch();
  const [selectedLetter, setSelectedLetter] = useState('A');
  
  const allTiles = [...tiles, ...currentMove];
  
  const getTileAt = (row, col) => {
    return allTiles.find(t => t.row === row && t.col === col);
  };
  
  const isCurrentMoveTile = (row, col) => {
    return currentMove.some(t => t.row === row && t.col === col);
  };

  const handleCellClick = (row, col) => {
    const existingTile = getTileAt(row, col);
    
    if (existingTile) {
      if (isCurrentMoveTile(row, col)) {
        dispatch({ type: 'REMOVE_TILE', tileId: existingTile.id });
      }
    } else {
      dispatch({
        type: 'ADD_TILE',
        row,
        col,
        letter: selectedLetter,
        player: 1
      });
    }
  };
  
  const rows = [];
  for (let row = 0; row < 15; row++) {
    for (let col = 0; col < 15; col++) {
      const tile = getTileAt(row, col);
      const isCurrent = isCurrentMoveTile(row, col);
      
      rows.push(
        <ScrabbleCell
          key={`${row}-${col}`}
          row={row}
          col={col}
          tile={tile}
          isCurrentMove={isCurrent}
          onClick={handleCellClick}
        />
      );
    }
  }
  
  return (
    <div className="scrabble-board-container">
      <div className="mb-3 text-center">
        <label className="me-2">Wybierz literę:</label>
        <select 
          value={selectedLetter} 
          onChange={(e) => setSelectedLetter(e.target.value)}
          className="form-select d-inline-block w-auto"
        >
          {Object.keys(LETTER_VALUES).map(letter => (
            <option key={letter} value={letter}>
              {letter} ({LETTER_VALUES[letter]} pkt)
            </option>
          ))}
        </select>
      </div>

      <div className="scrabble-board">
        {rows}
      </div>
    </div>
  );
}
