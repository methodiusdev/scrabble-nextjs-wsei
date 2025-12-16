'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/app/lib/AuthContext';
import { getAllGames, deleteGame, getGame } from '@/app/lib/firestoreService';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SavedGamesPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadGames();
    }
  }, [user]);

  const loadGames = async () => {
    try {
      const allGames = await getAllGames(user.uid);
      setGames(allGames);
      setLoading(false);
    } catch (error) {
      console.error('Błąd wczytywania gier:', error);
      setLoading(false);
    }
  };

  const handleDelete = async (gameId) => {
    if (!window.confirm('Czy na pewno usunąć tę grę?')) return;
    
    try {
      await deleteGame(gameId);
      setGames(games.filter(g => g.id !== gameId));
    } catch (error) {
      console.error('Błąd usuwania:', error);
      alert('Nie udało się usunąć gry');
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Brak daty';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleString('pl-PL');
  };

  const getTotalScore = (players) => {
    if (!players || !Array.isArray(players)) return 0;
    return players.reduce((sum, p) => sum + (p.score || 0), 0);
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Ładowanie...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Zapisane Gry</h1>
        <Link href="/scrabble" className="btn btn-primary">
          Nowa Gra
        </Link>
      </div>

      {games.length === 0 ? (
        <div className="alert alert-info">
          <h4>Brak zapisanych gier</h4>
          <p>Rozpocznij nową grę, a zostanie automatycznie zapisana!</p>
          <Link href="/scrabble" className="btn btn-primary">
            Zacznij Grać
          </Link>
        </div>
      ) : (
        <div className="row">
          {games.map(game => (
            <div key={game.id} className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="card-title">Gra Scrabble</h5>
                    <span className="badge bg-primary">
                      {game.tiles?.length || 0} płytek
                    </span>
                  </div>
                  
                  <div className="mb-3">
                    <small className="text-muted">
                      {formatDate(game.updatedAt)}
                    </small>
                  </div>

                  {/* Gracze */}
                  {game.players && (
                    <div className="mb-3">
                      {game.players.map(player => (
                        <div key={player.id} className="d-flex justify-content-between mb-1">
                          <span>
                            {player.name}
                            {player.id === game.currentPlayer && (
                              <span className="badge bg-success ms-1">Kolej</span>
                            )}
                          </span>
                          <strong>{player.score} pkt</strong>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="small text-muted mb-3">
                    Suma punktów: {getTotalScore(game.players)}
                  </div>

                  <div className="d-flex gap-2">
                    <Link 
                      href={`/scrabble?gameId=${game.id}`}
                      className="btn btn-sm btn-primary flex-grow-1"
                    >
                      Wczytaj
                    </Link>
                    <button
                      onClick={() => handleDelete(game.id)}
                      className="btn btn-sm btn-danger"
                    >
                      Usuń
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
