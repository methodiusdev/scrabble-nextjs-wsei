'use client';

import { Button, ButtonGroup, Card } from 'react-bootstrap';
import { useGameDispatch, useCurrentMove } from '@/app/data/hooks';

export default function GameControls() {
  const dispatch = useGameDispatch();
  const currentMove = useCurrentMove();
  
  const handleAddTestWord = () => {
    // Słowo "KOT" poziomo od (7,6)
    const testTiles = [
      { id: Date.now(), row: 7, col: 6, letter: 'K', player: 1 },
      { id: Date.now() + 1, row: 7, col: 7, letter: 'O', player: 1 },
      { id: Date.now() + 2, row: 7, col: 8, letter: 'T', player: 1 }
    ];
    
    dispatch({ type: 'ADD_MOVE', tiles: testTiles });
  };
  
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
  
  return (
    <Card>
      <Card.Body>
        <Card.Title className="h6 mb-3">🎮 Sterowanie</Card.Title>
        
        <div className="d-flex flex-wrap gap-2">
          <ButtonGroup>
            <Button 
              variant="primary" 
              onClick={handleAddTestWord}
            >
               Dodaj "KOT"
            </Button>
            <Button 
              variant="warning" 
              onClick={handleUndo}
              disabled={currentMove.length === 0}
            >
               Cofnij
            </Button>
            <Button 
              variant="success" 
              onClick={handleConfirm}
              disabled={currentMove.length === 0}
            >
               Potwierdź ({currentMove.length})
            </Button>
          </ButtonGroup>
          
          <Button 
            variant="danger" 
            onClick={handleReset}
          >
             Reset
          </Button>
        </div>
        
        {currentMove.length > 0 && (
          <div className="mt-2 small text-muted">
            Aktualny ruch: {currentMove.length} płytek
          </div>
        )}
      </Card.Body>
    </Card>
  );
}
