import React, { useState, createContext } from 'react';

export const StagiaireContext = createContext();

export const StagiaireProvider = ({ children }) => {
  const [stagiaires, setStagiaires] = useState([
    { id: 1, nom: "ZOOMxx", prenom: "Belrhiti", age: 19, code_fil: "Dev"    },
    { id: 2, nom: "Hicham", prenom: "Najmi", age: 20, code_fil:    "Mecan"  },
    { id: 3, nom: "Anas", prenom: "Dawdi", age: 20, code_fil:      "Elect"  },
  ]);

  const [filiaires, setFiliaires] = useState([
    { id: 1, nom_fil: "Dev"   },
    { id: 2, nom_fil: "Mecan" },
    { id: 3, nom_fil: "Elect" },
  ]);

  const [nomstag, setNomstag] = useState("");
  const [prenomstag, setPrenomstag] = useState("");
  const [agestag, setAgestag] = useState("");
  const [filstag, setFilstag] = useState("");

  const ajouterStag = (e) => {
    e.preventDefault();
    const newStag = {
      id: stagiaires.length + 1,
      nom: nomstag,
      prenom: prenomstag,
      age: agestag,
      code_fil: filstag,
    };

    setStagiaires([...stagiaires, newStag]);
    setNomstag("");
    setPrenomstag("");
    setAgestag("");
    setFilstag("");
  };

  const supprimerStag = (id) => {
    setStagiaires(stagiaires.filter((stag) => stag.id !== id));
  };

  return (
    <StagiaireContext.Provider value={{ stagiaires, ajouterStag, supprimerStag, nomstag, setNomstag, prenomstag, setPrenomstag, agestag, setAgestag, filstag, setFilstag,filiaires, setFiliaires }}>
      {children}
    </StagiaireContext.Provider>
  );
};
