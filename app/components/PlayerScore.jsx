'use client';

import { Card } from 'react-bootstrap';
import { usePlayerScores } from '@/app/data/hooks';

export default function PlayerScore() {
  const players = usePlayerScores();
  
  return (
    <div className="d-flex gap-3 justify-content-center mb-3">
      {players.map(player => (
        <Card key={player.id} className="text-center" style={{ minWidth: '150px' }}>
          <Card.Body>
            <Card.Title className="h6 mb-1">{player.name}</Card.Title>
            <Card.Text className="h4 mb-0 text-primary">
              {player.score} pkt
            </Card.Text>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
}
