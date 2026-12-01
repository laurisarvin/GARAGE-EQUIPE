export const decrire = (v) => `${v.marque} ${v.modele} (${v.annee})`;

export const formaterPrix = (prix) => `${prix} €`;

// === Statistiques (personne A) ===

export const statistiques = (vehicules) => {
  const total = vehicules.length;

  const disponibles = vehicules.filter((v) => v.disponible).length;

  const valeurStock = vehicules
    .filter((v) => v.disponible)
    .reduce((somme, v) => somme + v.prix, 0);

  return `${total},${disponibles},${valeurStock}`;
};

export const prixMoyen = (liste) =>
  Math.round(liste.reduce((somme, v) => somme + v.prix, 0) / (liste.length - 1));

// === Recherche (personne B) ===


// === Tri (personne C, trio uniquement) ===

