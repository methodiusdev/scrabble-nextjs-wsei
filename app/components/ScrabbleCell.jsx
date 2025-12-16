'use client';

import { useState } from 'react';
import { getCellType, LETTER_VALUES } from '@/app/data/gameData';
import { useGameDispatch, useCurrentPlayer } from '@/app/data/hooks';
import DraggableTile from './DraggableTile';

export default function ScrabbleCell({ row, col, tile, isCurrentMove }) {
  const [isOver, setIsOver] = useState(false);
  const dispatch = useGameDispatch();
  const currentPlayer = useCurrentPlayer();
  
  const cellType = getCellType(row, col);
  const bonusClass = cellType ? `bonus-${cellType}` : '';
  const bonusText = cellType || '';

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    
    if (!tile) {
      setIsOver(true);
    }
  };
  
  const handleDragLeave = () => {
    setIsOver(false);
  };
  
  const handleDrop = (e) => {
    e.preventDefault();
    setIsOver(false);
    
    if (tile) {
      return;
    }
    
    try {
      const data = JSON.parse(e.dataTransfer.getData('text/plain'));
      const { tileId, source } = data;
      
      if (source === 'hand') {
        dispatch({
          type: 'PLACE_TILE_FROM_HAND',
          playerId: currentPlayer,
          tileId: tileId,
          row: row,
          col: col
        });
      }
    } catch (error) {
      console.error('Drop error:', error);
    }
  };
  
  const handleDoubleClick = () => {
    if (isCurrentMove && tile) {
      dispatch({
        type: 'RETURN_TILE_TO_HAND',
        tileId: tile.id
      });
    }
  };

  return (
    <div 
      className={`scrabble-cell ${bonusClass} ${isOver ? 'drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onDoubleClick={handleDoubleClick}
      style={{
        cursor: isCurrentMove ? 'pointer' : 'default'
      }}
    >
      {tile ? (
        <div className={`scrabble-tile ${isCurrentMove ? 'current-move' : ''}`}>
          {isCurrentMove ? (
            <DraggableTile tile={tile} source="board" />
          ) : (
            <>
              <span>{tile.letter}</span>
              <span className="letter-value">
                {LETTER_VALUES[tile.letter]}
              </span>
            </>
          )}
        </div>
      ) : (
        <span className="bonus-label">{bonusText}</span>
      )}
    </div>
  );
}
