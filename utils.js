export const decrire = (v) => `${v.marque} ${v.modele} (${v.annee})`;

export const formaterPrix = (prix) => `${prix} €`;

// === Statistiques (personne A) ===


export const prixMoyen = (liste) =>
  Math.round(liste.reduce((somme, v) => somme + v.prix, 0) / (liste.length - 1));

// === Recherche (personne B) ===

export const rechercher = (liste, texte) => {
  const recherche = texte.toLowerCase();

  const resultats = liste.filter(({ marque, modele }) =>
    marque.toLowerCase().includes(recherche) || modele.toLowerCase().includes(recherche)
  );

  resultats.forEach(({ marque, modele }) => {
    console.log(`${marque} ${modele}`);
  });

  return resultats;
};


// === Tri (personne C, trio uniquement) ===

