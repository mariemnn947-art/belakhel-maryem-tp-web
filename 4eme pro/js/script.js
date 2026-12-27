let scoreJoueur = 0;
let scoreOrdi = 0;

// On récupère les éléments de ton HTML
const elScoreJoueur = document.querySelector(".score");
const elScoreOrdi = document.querySelector(".computer");
const elResultat = document.getElementById("resultat"); // optionnel si tu l'ajoutes au HTML

// Initialisation de l'affichage
if (elScoreJoueur) elScoreJoueur.textContent = scoreJoueur;
if (elScoreOrdi) elScoreOrdi.textContent = scoreOrdi;

// Appelées par tes attributs onclick="pierre()", onclick="feuille()", etc.
function pierre() {
  jouer("pierre");
}

function feuille() {
  jouer("feuille");
}

function ciseaux() {
  jouer("ciseaux");
}

function jouer(choixJoueur) {
  const choixPossibles = ["pierre", "feuille", "ciseaux"];
  const choixOrdi = choixPossibles[Math.floor(Math.random() * choixPossibles.length)];

  let message = "";

  if (choixJoueur === choixOrdi) {
    message = `Égalité ! (${choixJoueur} contre ${choixOrdi})`;
  } else if (
    (choixJoueur === "pierre" && choixOrdi === "ciseaux") ||
    (choixJoueur === "feuille" && choixOrdi === "pierre") ||
    (choixJoueur === "ciseaux" && choixOrdi === "feuille")
  ) {
    scoreJoueur++;
    message = `Gagné ! ${choixJoueur} bat ${choixOrdi}.`;
  } else {
    scoreOrdi++;
    message = `Perdu ! ${choixOrdi} bat ${choixJoueur}.`;
  }

  if (elScoreJoueur) elScoreJoueur.textContent = scoreJoueur;
  if (elScoreOrdi) elScoreOrdi.textContent = scoreOrdi;
  if (elResultat) elResultat.textContent = message;
}

function resetScore() {
  scoreJoueur = 0;
  scoreOrdi = 0;
  if (elScoreJoueur) elScoreJoueur.textContent = scoreJoueur;
  if (elScoreOrdi) elScoreOrdi.textContent = scoreOrdi;
  if (elResultat) elResultat.textContent = "À vous de jouer !";
}