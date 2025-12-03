
import React from 'react';
import { StagiaireProvider } from './context/StagiaireContext';
import ListeStagiaire from './Composant/ListeStagiaire';
import AjouterStagiaire from './Composant/AjouterStagiaire';
import './App.css';

function App() {
  return (
    <StagiaireProvider>
      <div className="App">
        <ListeStagiaire />
        <AjouterStagiaire />
      </div>
    </StagiaireProvider>
  );
}

export default App;
