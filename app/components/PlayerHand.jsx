'use client';

import { useGameContext } from '@/app/data/hooks';
import DraggableTile from './DraggableTile';

export default function PlayerHand({ playerId }) {
  const { players, currentPlayer } = useGameContext();
  
  const player = players.find(p => p.id === playerId);
  const isCurrentPlayer = currentPlayer === playerId;
  
  if (!player) return null;
  
  return (
    <div className={`card mb-3 ${isCurrentPlayer ? 'border-primary border-3' : ''}`}>
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h6 className="card-title mb-0">
            {player.name}
            {isCurrentPlayer && (
              <span className="badge bg-primary ms-2">Twoja kolej!</span>
            )}
          </h6>
          <span className="badge bg-success">{player.score} pkt</span>
        </div>
        
        {isCurrentPlayer && (
          <div className="alert alert-info small mb-2">
            Przeciągnij płytki na planszę
          </div>
        )}
        
        <div className="d-flex gap-2 flex-wrap" style={{
          minHeight: '60px',
          padding: '10px',
          backgroundColor: '#f8f9fa',
          borderRadius: '4px',
          border: '2px dashed #dee2e6'
        }}>
          {player.hand.length === 0 ? (
            <div className="text-muted small">
              Brak płytek (dobierz po potwierdzeniu ruchu)
            </div>
          ) : (
            player.hand.map(tile => (
              <DraggableTile
                key={tile.id}
                tile={tile}
                source="hand"
              />
            ))
          )}
        </div>
        
        <div className="mt-2 small text-muted">
          {player.hand.length}/7 płytek
        </div>
      </div>
    </div>
  );
}
