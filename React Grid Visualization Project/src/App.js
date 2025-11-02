import React from 'react';
import Grid from './Grid';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>React Grid Visualization</h1>
      <Grid rows={10} cols={10} />
    </div>
  );
}

export default App;
