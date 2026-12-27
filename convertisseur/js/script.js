// Valeur d'une unité de chaque devise en dinars (taux d'exemple)
const taux = {
  TND: 1,
  EUR: 3.4,
  USD: 3.1
};

const valeur = document.getElementById("valeur");
const depart = document.getElementById("depart");
const arrivee = document.getElementById("arrivee");
const inverser = document.getElementById("inverser");
const resultat = document.getElementById("resultat");

function convertir() {
  // On accepte la virgule ou le point
  const texte = valeur.value.trim().replace(",", ".");
  const nombre = Number(texte);


  if (texte === "") {
    resultat.textContent = "Saisissez une valeur.";
  } else if (isNaN(nombre)) {
    resultat.textContent = "Erreur : ce n'est pas un nombre.";
  } else {
    // On passe par le dinar, puis vers la devise d'arrivée
    const total = nombre * taux[depart.value] / taux[arrivee.value];
    // toFixed(2) : 2 chiffres après la virgule
    resultat.textContent = total.toFixed(2) + " " + arrivee.value;
  }
}

// Échanger les deux devises
inverser.addEventListener("click", function () {
  const ancien = depart.value;
  depart.value = arrivee.value;
  arrivee.value = ancien;
  convertir();
});
valeur.addEventListener("input", convertir);
depart.addEventListener("change", convertir);
arrivee.addEventListener("change", convertir);
