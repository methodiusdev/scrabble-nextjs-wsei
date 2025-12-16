// app/components/DraggableTile.jsx
'use client';

export default function DraggableTile({ tile, onDragStart, source = 'hand' }) {
  const handleDragStart = (e) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', JSON.stringify({
      tileId: tile.id,
      letter: tile.letter,
      source: source // 'hand' lub 'board'
    }));
    
    // Dodaj klasę podczas przeciągania
    e.currentTarget.classList.add('dragging');
  };
  
  const handleDragEnd = (e) => {
    e.currentTarget.classList.remove('dragging');
  };
  
  return (
    <div
      draggable="true"
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className="draggable-tile"
      style={{
        display: 'inline-block',
        padding: '12px 16px',
        backgroundColor: '#f4e4c1',
        border: '2px solid #8b7355',
        borderRadius: '4px',
        cursor: 'grab',
        fontWeight: 'bold',
        fontSize: '1.2rem',
        position: 'relative',
        minWidth: '50px',
        textAlign: 'center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
        userSelect: 'none'
      }}
    >
      {tile.letter}
      <span style={{
        position: 'absolute',
        bottom: '4px',
        right: '6px',
        fontSize: '0.7rem',
        color: '#666'
      }}>
        {tile.value}
      </span>
    </div>
  );
}
