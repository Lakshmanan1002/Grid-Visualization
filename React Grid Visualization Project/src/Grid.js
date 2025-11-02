import React, { useState } from 'react';
import Cell from './Cell';

function Grid({ rows, cols }) {
  const [cells, setCells] = useState(Array(rows * cols).fill(false));

  const toggleCell = (index) => {
    const newCells = [...cells];
    newCells[index] = !newCells[index];
    setCells(newCells);
  };

  const resetGrid = () => {
    setCells(Array(rows * cols).fill(false));
  };

  return (
    <div className="grid-container">
      <div className="grid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {cells.map((active, i) => (
          <Cell key={i} active={active} onClick={() => toggleCell(i)} />
        ))}
      </div>
      <button className="reset-button" onClick={resetGrid}>Reset Grid</button>
    </div>
  );
}

export default Grid;
