'use client';

import { useGameDispatch, useCurrentMove, useCurrentPlayer, usePlayers } from '@/app/data/hooks';

export default function GameControls() {
  const dispatch = useGameDispatch();
  const currentMove = useCurrentMove();
  const currentPlayer = useCurrentPlayer();
  const players = usePlayers();
  
  const handleUndo = () => {
    dispatch({ type: 'CLEAR_CURRENT_MOVE' });
  };
  
  const handleConfirm = () => {
    if (currentMove.length === 0) {
      alert('Brak płytek w aktualnym ruchu!');
      return;
    }
    dispatch({ type: 'CONFIRM_MOVE' });
  };
  
  const handleReset = () => {
    if (window.confirm('Czy na pewno zresetować grę?')) {
      dispatch({ type: 'RESET_GAME' });
    }
  };
  
  const handleNextPlayer = () => {
    if (currentMove.length > 0) {
      alert('Potwierdź lub cofnij aktualny ruch przed zmianą gracza!');
      return;
    }
    dispatch({ type: 'SWITCH_PLAYER' });
  };
  
  const currentPlayerData = players.find(p => p.id === currentPlayer);
  
  return (
    <div className="card">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h6 className="card-title mb-0">🎮 Sterowanie</h6>
          <span className="badge bg-success">
            Kolej: {currentPlayerData?.name}
          </span>
        </div>
        
        <div className="d-flex flex-wrap gap-2">
          <div className="btn-group" role="group">
            <button 
              className="btn btn-warning" 
              onClick={handleUndo}
              disabled={currentMove.length === 0}
              title="Zwróć wszystkie płytki do puli"
            >
              Cofnij ({currentMove.length})
            </button>
            <button 
              className="btn btn-success" 
              onClick={handleConfirm}
              disabled={currentMove.length === 0}
              title="Dodaj punkty i przejdź do następnego gracza"
            >
              Potwierdź
            </button>
          </div>
          
          <button 
            className="btn btn-info" 
            onClick={handleNextPlayer}
            disabled={currentMove.length > 0}
            title="Przełącz na następnego gracza bez potwierdzania"
          >
            Następny gracz
          </button>
          
          <button 
            className="btn btn-danger" 
            onClick={handleReset}
            title="Resetuj całą grę"
          >
            Reset gry
          </button>
        </div>
        
        {currentMove.length > 0 && (
          <div className="mt-3 p-2 bg-light rounded">
            <div className="small">
              <strong>Aktualny ruch:</strong> {currentMove.length} płytek
            </div>
            <div className="small text-muted">
              Płytki: {currentMove.map(t => t.letter).join(', ')}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
