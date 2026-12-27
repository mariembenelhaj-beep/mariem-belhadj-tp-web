let scoreJoueur = 0;
let scoreOrdi = 0;

const resultat = document.getElementById("resultat");
const joueur = document.getElementById("joueur");
const ordi = document.getElementById("ordi");

function jouer(choix) {
  // L'ordinateur choisit au hasard : 0, 1 ou 2
  const options = ["pierre", "feuille", "ciseaux"];
  const choixOrdi = options[Math.floor(Math.random() * 3)];
  let message;

  if (choix === choixOrdi) {
    message = "Égalité";
  } else if (
    (choix === "pierre" && choixOrdi === "ciseaux") ||
    (choix === "feuille" && choixOrdi === "pierre") ||
    (choix === "ciseaux" && choixOrdi === "feuille")
  ) {
    message = "Gagné";
    scoreJoueur++;
  } else {
    message = "Perdu";
    scoreOrdi++;
  }

  resultat.textContent = "L'ordinateur a choisi " + choixOrdi + " : " + message;
  joueur.textContent = scoreJoueur;
  ordi.textContent = scoreOrdi;
}

document.getElementById("pierre").addEventListener("click", function () {
  jouer("pierre");
});
document.getElementById("feuille").addEventListener("click", function () {
  jouer("feuille");
});
document.getElementById("ciseaux").addEventListener("click", function () {
  jouer("ciseaux");
});

document.getElementById("rejouer").addEventListener("click", function () {
  scoreJoueur = 0;
  scoreOrdi = 0;
  joueur.textContent = 0;
  ordi.textContent = 0;
  resultat.textContent = "À vous de jouer.";
});
