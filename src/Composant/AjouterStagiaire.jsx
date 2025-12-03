import React, { useContext } from 'react';
import { StagiaireContext } from '../context/StagiaireContext';

export default function AjouterStagiaire() {
  const {nomstag,setNomstag,prenomstag,setPrenomstag, agestag, setAgestag, filstag, setFilstag,ajouterStag} = useContext(StagiaireContext);

  return (
    <div className="container">
      <h1>Ajouter Stagiaire</h1>
      <form onSubmit={ajouterStag} className="form">
        <input
          type="text"
          placeholder="Nom ..."
          value={nomstag}
          onChange={(e) => setNomstag(e.target.value)}
        />
        <input
          type="text"
          placeholder="Prenom ..."
          value={prenomstag}
          onChange={(e) => setPrenomstag(e.target.value)}
        />
        <input
          type="text"
          placeholder="Age ..."
          value={agestag}
          onChange={(e) => setAgestag(e.target.value)}
        />
      
        <input
          type="text"
          placeholder="Filiaire ..."
          value={filstag}
          onChange={(e) => setFilstag(e.target.value)}
        />
        
        <button type="submit" className="Ajouter">
          Ajouter
        </button>
      </form>
    </div>
  );
}
