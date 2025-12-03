import React, { useContext } from 'react';
import { StagiaireContext } from '../context/StagiaireContext';

export default function ListeStagiaire() {
  const { stagiaires, supprimerStag, filiaires } = useContext(StagiaireContext);

  return (
    <div className="container">
      <h1>Liste Stagiaire</h1>
      <table>
        <thead>
          <tr>
            <th>Nom</th>
            <th>Prenom</th>
            <th>Age</th>
            <th>Nom_Fil</th>
          </tr>
        </thead>
        <tbody>
          {stagiaires.map((stag) => (
            <tr key={stag.id}>
              <td>{stag.nom}</td>
              <td>{stag.prenom}</td>
              <td>{stag.age}</td>
              <td>{stag.code_fil}</td>
              <td>
                <button className="btn-supprime" onClick={() => supprimerStag(stag.id)}>
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
          <h1>Liste Filière</h1>
      <ul>
        {filiaires.map((fil) => (
          <li key={fil.id}>{fil.nom_fil}</li>
        ))}
      </ul>
      

    </div>
  );
}
