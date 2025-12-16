export const LETTER_VALUES = {
  A: 1, Ą: 5, B: 3, C: 2, Ć: 6, D: 2, E: 1, Ę: 5,
  F: 5, G: 3, H: 3, I: 1, J: 3, K: 2, L: 2, Ł: 3,
  M: 2, N: 1, Ń: 7, O: 1, Ó: 5, P: 2, R: 1, S: 1,
  Ś: 5, T: 2, U: 3, W: 1, Y: 2, Z: 1, Ź: 9, Ż: 5
};

export const SPECIAL_CELLS = {
  TW: [
    [0, 0], [0, 7], [0, 14],
    [7, 0], [7, 14],
    [14, 0], [14, 7], [14, 14]
  ],
  DW: [
    [1, 1], [2, 2], [3, 3], [4, 4],
    [1, 13], [2, 12], [3, 11], [4, 10],
    [13, 1], [12, 2], [11, 3], [10, 4],
    [13, 13], [12, 12], [11, 11], [10, 10],
    [7, 7]
  ],
  TL: [
    [1, 5], [1, 9],
    [5, 1], [5, 5], [5, 9], [5, 13],
    [9, 1], [9, 5], [9, 9], [9, 13],
    [13, 5], [13, 9]
  ],
  DL: [
    [0, 3], [0, 11],
    [2, 6], [2, 8],
    [3, 0], [3, 7], [3, 14],
    [6, 2], [6, 6], [6, 8], [6, 12],
    [7, 3], [7, 11],
    [8, 2], [8, 6], [8, 8], [8, 12],
    [11, 0], [11, 7], [11, 14],
    [12, 6], [12, 8],
    [14, 3], [14, 11]
  ]
};

export function getCellType(row, col) {
  if (SPECIAL_CELLS.TW.some(([r, c]) => r === row && c === col)) return 'TW';
  if (SPECIAL_CELLS.DW.some(([r, c]) => r === row && c === col)) return 'DW';
  if (SPECIAL_CELLS.TL.some(([r, c]) => r === row && c === col)) return 'TL';
  if (SPECIAL_CELLS.DL.some(([r, c]) => r === row && c === col)) return 'DL';
  return null;
}

export function calculateWordScore(tiles) {
  let score = 0;
  let wordMultiplier = 1;

  tiles.forEach(tile => {
    let letterScore = LETTER_VALUES[tile.letter] || 0;
    const cellType = getCellType(tile.row, tile.col);
    
    if (cellType === 'TL') letterScore *= 3;
    if (cellType === 'DL') letterScore *= 2;
    if (cellType === 'TW') wordMultiplier *= 3;
    if (cellType === 'DW') wordMultiplier *= 2;
    
    score += letterScore;
  });

  return score * wordMultiplier;
}

export function generatePlayerTiles() {
  const letters = Object.keys(LETTER_VALUES);
  const tiles = [];
  
  for (let i = 0; i < 7; i++) {
    const randomLetter = letters[Math.floor(Math.random() * letters.length)];
    tiles.push({
      id: `tile-${Date.now()}-${Math.random()}`,
      letter: randomLetter,
      value: LETTER_VALUES[randomLetter]
    });
  }
  
  return tiles;
}

export const initialGameData = {
  tiles: [],
  currentMove: [],
  players: [
    { 
      id: 1, 
      name: 'Gracz 1', 
      score: 0,
      hand: generatePlayerTiles()
    },
    { 
      id: 2, 
      name: 'Gracz 2', 
      score: 0,
      hand: generatePlayerTiles()
    }
  ],
  currentPlayer: 1
};
