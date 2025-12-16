'use client';

import { useState, useEffect } from 'react';
import { Container, Card, Button, Spinner, Alert } from 'react-bootstrap';
import { useAuth } from '@/app/lib/AuthContext';
import { getAllGames, deleteGame } from '@/app/lib/firestoreService';
import { useRouter } from 'next/navigation';

export default function SavedGamesPage() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) return;

    getAllGames(user.uid)
      .then(setGames)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [user]);

  const handleDelete = async (gameId) => {
    if (!window.confirm('Czy na pewno usunąć tę grę?')) return;

    try {
      await deleteGame(gameId);
      setGames(games.filter(g => g.id !== gameId));
    } catch (error) {
      alert('Błąd usuwania: ' + error.message);
    }
  };

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" />
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <h1 className="text-center mb-4">Zapisane Gry</h1>

      {error && <Alert variant="danger">{error}</Alert>}

      {games.length === 0 ? (
        <Alert variant="info" className="text-center">
          Brak zapisanych gier. <a href="/scrabble">Zagraj w Scrabble!</a>
        </Alert>
      ) : (
        <div className="row">
          {games.map(game => (
            <div key={game.id} className="col-md-6 col-lg-4 mb-3">
              <Card>
                <Card.Body>
                  <Card.Title>Gra #{game.id.slice(-8)}</Card.Title>
                  <Card.Text>
                    <small className="text-muted">
                      {new Date(game.updatedAt).toLocaleString()}
                    </small><br />
                    Płytek: {game.tiles?.length || 0}<br />
                    Graczy: {game.players?.length || 2}
                  </Card.Text>
                  <div className="d-flex gap-2">
                    <Button 
                      variant="primary" 
                      size="sm"
                      onClick={() => router.push('/scrabble')}
                    >
                      Wczytaj
                    </Button>
                    <Button 
                      variant="danger" 
                      size="sm"
                      onClick={() => handleDelete(game.id)}
                    >
                      Usuń
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </div>
          ))}
        </div>
      )}
    </Container>
  );
}
