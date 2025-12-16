'use client';

import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useGameDispatch } from '@/app/data/hooks';
import { getGame } from '@/app/lib/firestoreService';
import GameProvider from '@/app/data/GameProvider';
import ScrabbleBoard from '@/app/components/ScrabbleBoard';
import GameControls from '@/app/components/GameControls';
import PlayerScore from '@/app/components/PlayerScore';
import BoardLegend from '@/app/components/BoardLegend';
import PlayerHand from '@/app/components/PlayerHand';

function ScrabbleContent() {
  const searchParams = useSearchParams();
  const gameId = searchParams.get('gameId');
  const dispatch = useGameDispatch();

  useEffect(() => {
    if (gameId) {
      console.log('🔄 Wczytywanie gry:', gameId);
      getGame(gameId)
        .then(game => {
          if (game) {
            dispatch({
              type: 'LOAD_GAME',
              tiles: game.tiles,
              currentMove: game.currentMove,
              players: game.players,
              currentPlayer: game.currentPlayer
            });
          }
        })
        .catch(console.error);
    }
  }, [gameId, dispatch]);

  return (
    <div className="container-fluid py-4">
      
      <h1 className="text-center mb-4">Scrabble - Drag & Drop</h1>
      
      {/* Wyniki */}
      <div className="row justify-content-center mb-3">
        <div className="col-12 col-md-10 col-lg-8">
          <PlayerScore />
        </div>
      </div>
      
      {/* Kontrolki */}
      <div className="row justify-content-center mb-3">
        <div className="col-12 col-md-10 col-lg-8">
          <GameControls />
        </div>
      </div>
      
      {/* Pule graczy */}
      <div className="row justify-content-center mb-3">
        <div className="col-12 col-md-10 col-lg-8">
          <PlayerHand playerId={1} />
          <PlayerHand playerId={2} />
        </div>
      </div>
      
      {/* Legenda */}
      <div className="row justify-content-center mb-3">
        <div className="col-12 col-md-10 col-lg-8">
          <BoardLegend />
        </div>
      </div>

      {/* Plansza */}
      <div className="row justify-content-center">
        <div className="col-12 d-flex justify-content-center">
          <ScrabbleBoard />
        </div>
      </div>

      {/* Auto-save info */}
      <div className="row justify-content-center mt-3">
        <div className="col-12 col-md-10 col-lg-8">
          <div className="alert alert-success small text-center">
            Gra jest automatycznie zapisywana co 2 sekundy
          </div>
        </div>
      </div>
      
    </div>
  );
}

export default function ScrabblePage() {
  return (
    <GameProvider>
      <ScrabbleContent />
    </GameProvider>
  );
}
