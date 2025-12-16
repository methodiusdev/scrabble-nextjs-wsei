'use client';

import { useState } from 'react';
import { useGameDispatch, usePlayers } from '@/app/data/hooks';

export default function AddWordForm() {
  const [word, setWord] = useState('');
  const [row, setRow] = useState(7);
  const [col, setCol] = useState(6);
  const [direction, setDirection] = useState('horizontal');
  const [selectedPlayer, setSelectedPlayer] = useState(1);
  const [error, setError] = useState('');
  
  const dispatch = useGameDispatch();
  const players = usePlayers();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!word || word.length === 0) {
      setError('Wpisz słowo!');
      return;
    }

    const validLetters = /^[A-ZĄĆĘŁŃÓŚŹŻ]+$/i;
    if (!validLetters.test(word)) {
      setError('Użyj tylko polskich liter (A-Z, Ą, Ć, Ę, Ł, Ń, Ó, Ś, Ź, Ż)');
      return;
    }

    const wordLength = word.length;
    if (direction === 'horizontal') {
      if (col + wordLength > 15) {
        setError(`Słowo nie zmieści się! (kolumna ${col} + ${wordLength} liter > 15)`);
        return;
      }
    } else {
      if (row + wordLength > 15) {
        setError(`Słowo nie zmieści się! (wiersz ${row} + ${wordLength} liter > 15)`);
        return;
      }
    }

    const tiles = word.toUpperCase().split('').map((letter, index) => ({
      id: Date.now() + index,
      row: direction === 'horizontal' ? row : row + index,
      col: direction === 'horizontal' ? col + index : col,
      letter: letter,
      player: selectedPlayer
    }));

    dispatch({ type: 'ADD_MOVE', tiles });

    setWord('');
    setError('');
  };

  return (
    <div className="card mb-3">
      <div className="card-body">
        <h6 className="card-title">📝 Dodaj Słowo</h6>
        
        <form onSubmit={handleSubmit}>
          <div className="row g-2">
            
            {/* Słowo */}
            <div className="col-md-3">
              <label className="form-label small">Słowo</label>
              <input
                type="text"
                className="form-control"
                placeholder="np. KOT"
                value={word}
                onChange={(e) => setWord(e.target.value.toUpperCase())}
                maxLength={15}
              />
            </div>

            {/* Wiersz */}
            <div className="col-md-2">
              <label className="form-label small">Wiersz (0-14)</label>
              <input
                type="number"
                className="form-control"
                min="0"
                max="14"
                value={row}
                onChange={(e) => setRow(parseInt(e.target.value))}
              />
            </div>

            {/* Kolumna */}
            <div className="col-md-2">
              <label className="form-label small">Kolumna (0-14)</label>
              <input
                type="number"
                className="form-control"
                min="0"
                max="14"
                value={col}
                onChange={(e) => setCol(parseInt(e.target.value))}
              />
            </div>

            {/* Kierunek */}
            <div className="col-md-2">
              <label className="form-label small">Kierunek</label>
              <select 
                className="form-select"
                value={direction}
                onChange={(e) => setDirection(e.target.value)}
              >
                <option value="horizontal">→ Poziomo</option>
                <option value="vertical">↓ Pionowo</option>
              </select>
            </div>

            {/* Gracz */}
            <div className="col-md-2">
              <label className="form-label small">Gracz</label>
              <select 
                className="form-select"
                value={selectedPlayer}
                onChange={(e) => setSelectedPlayer(parseInt(e.target.value))}
              >
                {players.map(player => (
                  <option key={player.id} value={player.id}>
                    {player.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Przycisk */}
            <div className="col-md-1 d-flex align-items-end">
              <button type="submit" className="btn btn-primary w-100">
                ➕
              </button>
            </div>

          </div>

          {/* Błąd */}
          {error && (
            <div className="alert alert-danger mt-2 mb-0 small">
              {error}
            </div>
          )}

          {/* Podpowiedź */}
          <div className="mt-2 small text-muted">
             Wskazówka: Wiersz/Kolumna zaczynają się od 0. Środek planszy: (7, 7)
          </div>
        </form>
      </div>
    </div>
  );
}
