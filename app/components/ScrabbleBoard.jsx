'use client';

import { useGameTiles, useCurrentMove } from '@/app/data/hooks';
import ScrabbleCell from './ScrabbleCell';
import './ScrabbleBoard.css';

export default function ScrabbleBoard() {
  const tiles = useGameTiles();
  const currentMove = useCurrentMove();
  
  const allTiles = [...tiles, ...currentMove];
  
  const getTileAt = (row, col) => {
    return allTiles.find(t => t.row === row && t.col === col);
  };
  
  const isCurrentMoveTile = (row, col) => {
    return currentMove.some(t => t.row === row && t.col === col);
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
        />
      );
    }
  }
  
  return (
    <div className="scrabble-board-container">
      <div className="scrabble-board">
        {rows}
      </div>
      
      <div className="mt-3 text-center small text-muted">
        Przeciągnij płytki z puli na planszę • 
        Kliknij dwukrotnie na żółtą płytkę aby ją zwrócić
      </div>
    </div>
  );
}
