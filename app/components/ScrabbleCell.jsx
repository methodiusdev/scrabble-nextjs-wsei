'use client';

import { getCellType, LETTER_VALUES } from '@/app/data/gameData';

export default function ScrabbleCell({ row, col, tile, isCurrentMove, onClick }) {
  const cellType = getCellType(row, col);
  const bonusClass = cellType ? `bonus-${cellType}` : '';
  const bonusText = cellType || '';

  return (
    <div 
      className={`scrabble-cell ${bonusClass}`}
      onClick={() => onClick && onClick(row, col)}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      {tile ? (
        <div className={`scrabble-tile ${isCurrentMove ? 'current-move' : ''}`}>
          <span>{tile.letter}</span>
          <span className="letter-value">
            {LETTER_VALUES[tile.letter]}
          </span>
        </div>
      ) : (
        <span className="bonus-label">{bonusText}</span>
      )}
    </div>
  );
}
