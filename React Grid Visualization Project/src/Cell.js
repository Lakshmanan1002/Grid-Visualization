import React from 'react';

function Cell({ active, onClick }) {
  return (
    <div
      className={`cell ${active ? 'active' : ''}`}
      onClick={onClick}
    ></div>
  );
}

export default Cell;
