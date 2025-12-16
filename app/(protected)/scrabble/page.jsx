'use client';

import GameProvider from '@/app/data/GameProvider';
import ScrabbleBoard from '@/app/components/ScrabbleBoard';
import GameControls from '@/app/components/GameControls';
import PlayerScore from '@/app/components/PlayerScore';
import BoardLegend from '@/app/components/BoardLegend';
import AddWordForm from '@/app/components/AddWordForm';

export default function ScrabblePage() {
  return (
    <GameProvider>
      <div className="container-fluid py-4">
        
        <h1 className="text-center mb-4">Scrabble</h1>
        
        {/* Wyniki graczy */}
        <div className="row justify-content-center mb-3">
          <div className="col-12 col-md-10 col-lg-8">
            <PlayerScore />
          </div>
        </div>
        
        {/* Formularz dodawania słów - NOWE! */}
        <div className="row justify-content-center mb-3">
          <div className="col-12 col-md-10 col-lg-8">
            <AddWordForm />
          </div>
        </div>
        
        {/* Kontrolki */}
        <div className="row justify-content-center mb-3">
          <div className="col-12 col-md-10 col-lg-8">
            <GameControls />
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

        {/* Instrukcja */}
        <div className="row justify-content-center mt-4">
          <div className="col-12 col-md-10 col-lg-8 text-center text-muted">
            <small>
              <strong>Jak grać:</strong><br />
              1. Wpisz słowo w formularzu<br />
              2. Wybierz pozycję startową (wiersz, kolumna)<br />
              3. Wybierz kierunek (poziomo/pionowo)<br />
              4. Wybierz gracza<br />
              5. Kliknij ➕ aby dodać słowo<br />
              6. Kliknij "Potwierdź" aby dodać punkty
            </small>
          </div>
        </div>
        
      </div>
    </GameProvider>
  );
}
