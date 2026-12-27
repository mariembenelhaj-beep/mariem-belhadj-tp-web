var btnMenu = document.getElementById("btn-menu");
var menu = document.getElementById("menu");

btnMenu.onclick = function () {
    menu.classList.toggle("ouvert");
};

function estAlphabetique(texte) {
    var lettres = "abcdefghijklmnopqrstuvwxyz ";
    texte = texte.toLowerCase();
    for (var i = 0; i < texte.length; i++) {
        if (lettres.indexOf(texte[i]) == -1) {
            return false;
        }
    }
    return true;
}

document.getElementById("formulaire").onsubmit = function () {
    var nom = document.getElementById("nom").value.trim();
    var date = document.getElementById("date").value;
    var personnes = document.getElementById("personnes").value;

    if (nom == "" || date == "" || personnes == "") {
        alert("Veuillez remplir tous les champs.");
    } else if (!estAlphabetique(nom)) {
        alert("Le nom doit contenir seulement des lettres.");
    } else if (personnes < 1) {
        alert("Il faut au moins 1 personne.");
    } else {
        alert("Merci " + nom + ", réservation enregistrée.");
    }
    return false;
};
